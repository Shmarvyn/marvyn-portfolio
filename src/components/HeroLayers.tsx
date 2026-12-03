"use client";

import { useEffect, useRef } from "react";

const TAU = Math.PI * 2;

type RGB = [number, number, number];
const SIGNAL: RGB = [248, 93, 84]; // #F85D54, the single accent

type Layer = {
  name: string;
  kind: "wave" | "ticks";
  spacing: number; // px between rows
  offset: number; // px added to the shared row origin so layers interleave
  wavelength: number; // px of one wave cycle (ticks: one pulse cycle)
  speed: number; // cycles per second at rest
  amp: number; // px of vertical travel at full level
  width: number; // line weight
  alpha: number; // peak alpha at full level
  reach: number; // share of the field radius this layer reaches
  dirGain: number; // how strongly horizontal motion steers the wave direction
  speedAmp: number; // extra amplitude at full pointer speed
  signal: boolean;
};

// Four stems, densest and quietest first. Only the last uses the red accent.
const LAYERS: readonly Layer[] = [
  { name: "bass", kind: "wave", spacing: 40, offset: 0, wavelength: 380, speed: 0.16, amp: 7, width: 1, alpha: 0.22, reach: 1.2, dirGain: 0.4, speedAmp: 0, signal: false },
  { name: "keys", kind: "wave", spacing: 80, offset: 20, wavelength: 190, speed: 0.3, amp: 12, width: 1, alpha: 0.32, reach: 1.0, dirGain: 0.8, speedAmp: 0.3, signal: false },
  { name: "drums", kind: "ticks", spacing: 120, offset: 30, wavelength: 110, speed: 0.55, amp: 20, width: 1, alpha: 0.45, reach: 0.85, dirGain: 0.2, speedAmp: 0.6, signal: false },
  { name: "vocals", kind: "wave", spacing: 160, offset: 70, wavelength: 120, speed: 0.5, amp: 24, width: 1.25, alpha: 0.8, reach: 0.7, dirGain: 1, speedAmp: 0.8, signal: true },
];

const MOUSE_RADIUS = 300;
const TOUCH_RADIUS = 150;
const SAMPLE_STEP = 8; // px between wave samples
const TICK_GAP = 24; // px between drum ticks
const ALPHA_BUCKETS = 12; // line alpha is quantised so each layer batches into few strokes
const MIN_LEVEL = 0.02;

// Cursor head springs to the pointer, a second lobe trails it.
const LOBES = [
  { k: 300, z: 0.6, r: 1, w: 1 },
  { k: 60, z: 0.5, r: 0.82, w: 0.7 },
] as const;

const FADE_IN_MS = 320;
const FADE_OUT_MS = 400;
const TOUCH_FADE_OUT_MS = 600;
const AMP_IN_MS = 260; // mix comes up while the cursor moves
const SETTLE_MS = 1100; // and settles back to silence once it stops
const IDLE_MS = 140;
const LEVEL_MS = 220; // fader smoothing
const SPEED_MS = 120; // velocity smoothing
const SPEED_FULL = 1600; // px/s that counts as "fast"
const DIR_FULL = 900; // px/s of axis velocity that fully steers a layer
const ROW_LIFT = 0.9; // vertical motion lifts rows ahead of the cursor
const GHOST_CAP = 0.5; // touch drift mixes gently

const RING_RADIUS = 0.8;
const RING_ALPHA = 0.3;
const RING_DASH = [3, 5];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const hash = (n: number) => {
  const h = Math.sin(n * 127.1) * 43758.5453;
  return h - Math.floor(h);
};

// How loud each layer is for a given pointer speed (0..1): calm layers favour
// slow movement, energetic layers come in as the cursor speeds up.
const FADERS: readonly ((speed: number) => number)[] = [
  (s) => 0.3 + 0.7 * (1 - smooth(0.1, 0.8, s)), // bass
  (s) => 0.35 + 0.65 * Math.exp(-(((s - 0.4) / 0.3) ** 2)), // keys
  (s) => 0.1 + 0.9 * smooth(0.15, 0.75, s), // drums
  (s) => smooth(0.3, 0.95, s), // vocals
];

type Pointer = { x: number; y: number; kind: "mouse" | "touch" };

/**
 * Hero audio-stem layers: four faint tracks of waveform rows over the hero,
 * each with its own spacing, frequency, speed, amplitude and weight. The
 * cursor acts as the mixer. Distance sets presence, speed fades the energetic
 * layers in, horizontal motion steers the wave direction and vertical motion
 * lifts the rows ahead of it. Hidden at rest; decorative and pointer-passive.
 */
export function HeroLayers() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const touchQuery = window.matchMedia("(hover: none), (pointer: coarse)");

    let reduced = reducedQuery.matches;
    let coarse = touchQuery.matches;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let color = "20, 20, 20";
    let frame = 0;
    let lastTime = 0;
    let visible = true;

    let pointer: Pointer | null = null;
    let ghosting = false;
    let target = { x: 0, y: 0 };
    let presence = 0;
    let fadeOutMs = FADE_OUT_MS;
    let radius = MOUSE_RADIUS;
    let amp = 0;
    let lastMove = 0;
    let svx = 0;
    let svy = 0;

    const lobes = LOBES.map(() => ({ x: 0, y: 0, vx: 0, vy: 0 }));
    const levels = LAYERS.map(() => 0);
    const phases = LAYERS.map(() => 0);

    const readColor = () => {
      const raw = getComputedStyle(document.documentElement).getPropertyValue("--ink").trim();
      const hex = raw.replace("#", "");
      if (hex.length === 6) {
        const n = parseInt(hex, 16);
        color = [(n >> 16) & 255, (n >> 8) & 255, n & 255].join(", ");
      }
    };

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      draw();
    };

    const animating = () =>
      !reduced && (coarse || presence > 0.001 || amp > 0.001 || pointer !== null);

    const placeLobes = (x: number, y: number) => {
      for (const l of lobes) {
        l.x = x;
        l.y = y;
        l.vx = 0;
        l.vy = 0;
      }
    };

    const stepLobes = (dt: number) => {
      for (let i = 0; i < lobes.length; i++) {
        const l = lobes[i];
        const { k, z } = LOBES[i];
        const tx = i === 0 ? target.x : lobes[i - 1].x;
        const ty = i === 0 ? target.y : lobes[i - 1].y;
        const c = 2 * z * Math.sqrt(k);
        l.vx += (k * (tx - l.x) - c * l.vx) * dt;
        l.vy += (k * (ty - l.y) - c * l.vy) * dt;
        l.x += l.vx * dt;
        l.y += l.vy * dt;
      }
    };

    // Field strength (0..1) of the cursor lobes at a point for a layer reach.
    const field = (x: number, y: number, reach: number) => {
      let rest = 1;
      for (let i = 0; i < lobes.length; i++) {
        const l = lobes[i];
        const lr = radius * reach * LOBES[i].r;
        const dx = x - l.x;
        const dy = y - l.y;
        const u2 = (dx * dx + dy * dy) / (lr * lr);
        if (u2 >= 1) continue;
        const f = (1 - u2) * (1 - u2) * LOBES[i].w;
        rest *= 1 - f;
      }
      return 1 - rest;
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      const eased = easeOutCubic(clamp01(presence));
      if (reduced || eased <= 0.001) return;

      const head = lobes[0];
      const speedN = clamp01(Math.hypot(svx, svy) / SPEED_FULL);
      const vyN = Math.max(-1, Math.min(1, svy / DIR_FULL));
      const navH = width >= 768 ? 80 : 64;
      const originY = navH % LAYERS[0].spacing;

      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      for (let li = 0; li < LAYERS.length; li++) {
        const layer = LAYERS[li];
        const level = levels[li] * eased;
        if (level < MIN_LEVEL) continue;

        const reachPx = radius * layer.reach * 1.02;
        const ampPx = layer.amp * (1 + layer.speedAmp * speedN);
        const phase = phases[li];
        const rgb = layer.signal ? SIGNAL.join(", ") : color;
        const paths: (Path2D | null)[] = new Array(ALPHA_BUCKETS).fill(null);
        const addSegment = (x1: number, y1: number, x2: number, y2: number, strength: number) => {
          const b = Math.min(ALPHA_BUCKETS - 1, Math.round(clamp01(strength) * ALPHA_BUCKETS - 0.5));
          if (b < 0) return;
          const path = (paths[b] ??= new Path2D());
          path.moveTo(x1, y1);
          path.lineTo(x2, y2);
        };

        const firstRow = Math.floor((head.y - reachPx - originY - layer.offset) / layer.spacing);
        const lastRow = Math.ceil((head.y + reachPx - originY - layer.offset) / layer.spacing);
        const xMin = Math.max(0, Math.min(head.x, lobes[1].x) - reachPx);
        const xMax = Math.min(width, Math.max(head.x, lobes[1].x) + reachPx);

        for (let row = firstRow; row <= lastRow; row++) {
          const rowY = originY + layer.offset + row * layer.spacing;
          if (rowY < -20 || rowY > height + 20) continue;
          const jitter = 0.75 + 0.25 * hash(row * 3.1 + li * 17.7);
          // Rows ahead of vertical motion lift; the ones behind it relax.
          const dyN = Math.max(-1, Math.min(1, (rowY - head.y) / reachPx));
          const lift = Math.max(0.25, 1 + ROW_LIFT * vyN * dyN);
          const rowAmp = ampPx * jitter * lift;
          const rowPhase = phase + row * 0.9 + li * 1.3;

          if (layer.kind === "wave") {
            let prevX = 0;
            let prevY = 0;
            let prevS = 0;
            let havePrev = false;
            const startX = Math.floor(xMin / SAMPLE_STEP) * SAMPLE_STEP;
            for (let x = startX; x <= xMax + SAMPLE_STEP; x += SAMPLE_STEP) {
              const f = field(x, rowY, layer.reach);
              const s = f * level;
              if (f < 0.002) {
                havePrev = false;
                continue;
              }
              const w =
                0.7 * Math.sin((TAU * x) / layer.wavelength + rowPhase) +
                0.3 * Math.sin((TAU * x) / (layer.wavelength * 0.37) - rowPhase * 1.7);
              const y = rowY + w * rowAmp * f * level;
              if (havePrev) addSegment(prevX, prevY, x, y, Math.min(prevS, s));
              prevX = x;
              prevY = y;
              prevS = s;
              havePrev = true;
            }
          } else {
            const startK = Math.floor(xMin / TICK_GAP);
            const endK = Math.ceil(xMax / TICK_GAP);
            for (let k = startK; k <= endK; k++) {
              const x = k * TICK_GAP;
              const f = field(x, rowY, layer.reach);
              if (f < 0.002) continue;
              const pulse = Math.pow(0.5 + 0.5 * Math.sin((TAU * x) / layer.wavelength - rowPhase), 4);
              const h = pulse * rowAmp * f * level;
              if (h < 0.7) continue;
              const sx = (Math.floor(x * dpr) + 0.5) / dpr;
              addSegment(sx, rowY - h, sx, rowY + h, f * level);
            }
          }
        }

        ctx.lineWidth = layer.width;
        for (let b = 0; b < ALPHA_BUCKETS; b++) {
          const path = paths[b];
          if (!path) continue;
          ctx.strokeStyle = `rgba(${rgb}, ${(layer.alpha * (b + 0.5)) / ALPHA_BUCKETS})`;
          ctx.stroke(path);
        }
      }

      const fade = eased * (0.35 + 0.65 * amp);
      ctx.save();
      ctx.lineWidth = 1;
      ctx.setLineDash(RING_DASH);
      ctx.strokeStyle = `rgba(${SIGNAL.join(", ")}, ${RING_ALPHA * fade})`;
      ctx.beginPath();
      ctx.arc(head.x, head.y, radius * RING_RADIUS, 0, TAU);
      ctx.stroke();
      ctx.restore();
      ctx.fillStyle = `rgba(${SIGNAL.join(", ")}, ${0.9 * eased})`;
      ctx.beginPath();
      ctx.arc(head.x, head.y, 2, 0, TAU);
      ctx.fill();
    };

    const tick = (now: number) => {
      frame = 0;
      const dt = lastTime ? Math.min(64, now - lastTime) : 16;
      lastTime = now;

      if (!reduced) {
        const ghost = coarse && pointer === null;
        if (ghost) {
          // Touch drift: an unseen cursor wanders the hero and mixes gently.
          const t = now / 1000;
          target = {
            x: width * (0.5 + 0.36 * Math.sin(t * 0.23)),
            y: height * (0.5 + 0.28 * Math.sin(t * 0.17 + 1)),
          };
          if (!ghosting) {
            placeLobes(target.x, target.y);
            fadeOutMs = TOUCH_FADE_OUT_MS;
            radius = TOUCH_RADIUS;
          }
        }
        ghosting = ghost;

        const active = pointer !== null || ghost;
        if (active) presence = Math.min(1, presence + dt / FADE_IN_MS);
        else if (presence > 0) presence = Math.max(0, presence - dt / fadeOutMs);

        const moving = ghost || (pointer !== null && now - lastMove < IDLE_MS);
        const cap = ghost ? GHOST_CAP : 1;
        if (moving && amp < cap) amp = Math.min(cap, amp + dt / AMP_IN_MS);
        else if (!moving || amp > cap) amp = Math.max(moving ? cap : 0, amp - dt / SETTLE_MS);

        if (presence > 0 || active) {
          const sub = dt > 20 ? 2 : 1;
          for (let s = 0; s < sub; s++) stepLobes(dt / 1000 / sub);
          const k = 1 - Math.exp(-dt / SPEED_MS);
          svx += (lobes[0].vx - svx) * k;
          svy += (lobes[0].vy - svy) * k;
        }

        const speedN = clamp01(Math.hypot(svx, svy) / SPEED_FULL);
        const kl = 1 - Math.exp(-dt / LEVEL_MS);
        const vxN = Math.max(-1, Math.min(1, svx / DIR_FULL));
        for (let i = 0; i < LAYERS.length; i++) {
          const goal = amp * amp * (3 - 2 * amp) * FADERS[i](speedN);
          levels[i] += (goal - levels[i]) * kl;
          phases[i] += TAU * LAYERS[i].speed * (1 + LAYERS[i].dirGain * 2.2 * vxN) * (dt / 1000);
        }
      }

      draw();
      schedule();
    };

    function schedule() {
      if (frame || !visible || document.hidden) {
        if (!animating()) lastTime = 0;
        return;
      }
      if (animating()) frame = requestAnimationFrame(tick);
      else lastTime = 0;
    }

    const toLocal = (event: PointerEvent): Pointer | null => {
      const rect = wrap.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) return null;
      return { x, y, kind: event.pointerType === "mouse" ? "mouse" : "touch" };
    };

    const enter = (next: Pointer) => {
      const wasIdle = pointer === null && presence < 0.001;
      pointer = next;
      lastMove = performance.now();
      target = { x: next.x, y: next.y };
      if (wasIdle) {
        placeLobes(next.x, next.y);
        svx = 0;
        svy = 0;
      }
      if (next.kind === "touch") {
        radius = TOUCH_RADIUS;
        fadeOutMs = TOUCH_FADE_OUT_MS;
      } else {
        radius = MOUSE_RADIUS;
        fadeOutMs = FADE_OUT_MS;
      }
      schedule();
    };

    const leave = () => {
      pointer = null;
      schedule();
    };

    const onMove = (event: PointerEvent) => {
      if (reduced) return;
      const next = toLocal(event);
      if (!next) {
        if (pointer) leave();
        return;
      }
      if (next.kind === "touch" && event.buttons === 0 && event.type !== "pointerdown") return;
      enter(next);
    };
    const onLeave = () => {
      if (pointer?.kind === "mouse") leave();
    };
    const onEnd = () => {
      if (pointer?.kind === "touch") leave();
    };

    const onReduced = () => {
      reduced = reducedQuery.matches;
      if (reduced) {
        pointer = null;
        presence = 0;
        amp = 0;
        levels.fill(0);
      }
      draw();
      schedule();
    };
    const onTouchQuery = () => {
      coarse = touchQuery.matches;
      draw();
      schedule();
    };

    const themeObserver = new MutationObserver(() => {
      readColor();
      draw();
    });
    const colorScheme = window.matchMedia("(prefers-color-scheme: dark)");
    const onScheme = () => {
      readColor();
      draw();
    };

    const resizeObserver = new ResizeObserver(resize);
    const intersection = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) schedule();
      },
      { threshold: 0 },
    );
    const onVisibility = () => {
      if (!document.hidden) schedule();
    };

    readColor();
    resize();
    resizeObserver.observe(wrap);
    intersection.observe(wrap);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });
    colorScheme.addEventListener("change", onScheme);
    reducedQuery.addEventListener("change", onReduced);
    touchQuery.addEventListener("change", onTouchQuery);
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", onLeave);
    window.addEventListener("pointerup", onEnd);
    window.addEventListener("pointercancel", onEnd);
    schedule();

    return () => {
      if (frame) cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersection.disconnect();
      themeObserver.disconnect();
      colorScheme.removeEventListener("change", onScheme);
      reducedQuery.removeEventListener("change", onReduced);
      touchQuery.removeEventListener("change", onTouchQuery);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("pointerup", onEnd);
      window.removeEventListener("pointercancel", onEnd);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <canvas ref={canvasRef} className="block" />
    </div>
  );
}
