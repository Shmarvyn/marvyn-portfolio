"use client";

import { useEffect, useRef } from "react";

const SPACING = 40;
// Each lattice point is a thin vertical stem (a bar of a waveform) through its
// grid point. Stems are 0px tall at rest and nothing is drawn; their half-height
// and alpha grow continuously from 0 with field strength, so they never pop.
const STEM_WIDTH = 1; // px, crisp at any DPR (x is snapped to the device pixel)
const STEM_MAX_HALF = 20; // px above and below the grid point at full strength
const STEM_MAX_HALF_TOUCH = 16;
const STEM_VARIATION = 0.45; // share of the height the organic variation can remove
const MIN_STEM_HALF = 0.6; // below this a stem is invisible, so skip the draw call
const EDGE_ALPHA_GAIN = 1.6; // alpha reaches 1 before the stem is fully grown
const AMP_IN_MS = 260; // stems grow while the cursor moves
const SETTLE_MS = 1100; // and settle back to 0 once it stops
const IDLE_MS = 140; // pause before the cursor counts as stopped
const HEAT_MAX_ALPHA = 0.92;
const MOUSE_INFLUENCE = 240;
const TOUCH_INFLUENCE = 120;
const FADE_IN_MS = 320;
const FADE_OUT_MS = 400;
const TOUCH_FADE_OUT_MS = 600;
const DRIFT_LOOP_MS = 12000;
const MAX_DPR = 2;
const THEME_MS = 260; // matches the CSS theme transition

// The blob is a chain of metaball-like lobes. The head springs to the cursor;
// each following lobe springs to the one before it, so the silhouette trails,
// stretches along the direction of motion and settles into a round blob.
// k = spring stiffness (1/s^2), z = damping ratio, r = radius factor of the
// field radius, w = lobe strength.
const LOBES = [
  { k: 300, z: 0.6, r: 1, w: 1 },
  { k: 130, z: 0.55, r: 0.92, w: 0.8 },
  { k: 75, z: 0.5, r: 0.78, w: 0.65 },
  { k: 44, z: 0.5, r: 0.62, w: 0.5 },
  { k: 26, z: 0.5, r: 0.46, w: 0.38 },
] as const;
const WOBBLE_A = 0.16; // 3-lobe silhouette wobble amplitude
const WOBBLE_B = 0.09; // 5-lobe silhouette wobble amplitude
const SWELL_MAX = 0.22; // extra field radius at high pointer speed
const SWELL_SPEED = 2600; // px/s that reaches full swell

// Ripples are a gentle hint: few, slow, low-amplitude and short-lived.
const RIPPLE_SPEED = 300; // px/s ring expansion
const RIPPLE_LIFE_MS = 800;
const RIPPLE_ATTACK_MS = 150; // fade-in so a ring never pops on
const RIPPLE_WIDTH = 46; // px, gaussian envelope of the ring
const RIPPLE_WAVELENGTH = 60; // px between crest and crest inside the ring
const RIPPLE_SPACING = 200; // px of cursor travel per emitted ring
const RIPPLE_MIN_GAP_MS = 220;
const RIPPLE_MAX = 3;
const RIPPLE_AMP_MIN = 0.3;
const RIPPLE_AMP_MAX = 0.6;
const RIPPLE_STEM_GAIN = 0.8; // stem height per unit of ripple crest
const RIPPLE_PHASE_X = 0.012; // rad per px: phase offset across columns
const RIPPLE_ALPHA = 0.6;
const RIPPLE_HEAT = 0.55;
const RIPPLE_HEAT_MAX = 0.22;

type RGB = [number, number, number];

const hash = (x: number, y: number) => {
  const h = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return h - Math.floor(h);
};

// Quiet Ledger: one signal-red accent. Dots near the cursor swell and shift
// from neutral ink to signal, fading back to ink at the edge of the field.
const SIGNAL: RGB = [248, 93, 84]; // #F85D54
const HEAT_FROM = 0.04; // field strength where the tint starts
const HEAT_TO = 0.7; // field strength where dots are fully signal
const HEAT_CURVE = 1.3; // >1 keeps the red core tight
const RING_RADIUS = 0.82; // thin ring radius as a share of the field radius
const RING_ALPHA = 0.32;
const RING_DASH = [3, 5];

type Pointer = {
  x: number;
  y: number;
  kind: "mouse" | "touch";
};

type Lobe = { x: number; y: number; vx: number; vy: number };
type Ripple = { x: number; y: number; born: number; amp: number };

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * Decorative dot lattice filling its positioned parent (the hero). Pointer
 * input is read passively from window and hit-tested against the field's own
 * rect, so the headline, CTAs and nav stay fully interactive above it.
 */
export function DotField() {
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
    let base: RGB = [20, 20, 20];
    let frame = 0;
    let lastTime = 0;
    let visible = true;

    let pointer: Pointer | null = null;
    let target = { x: 0, y: 0 };
    let presence = 0;
    let fadeOutMs = FADE_OUT_MS;
    let radius = MOUSE_INFLUENCE;
    let swell = 0;
    let amp = 0;
    let lastMove = 0;

    const lobes: Lobe[] = LOBES.map(() => ({ x: 0, y: 0, vx: 0, vy: 0 }));
    const ripples: Ripple[] = [];
    let travelled = 0;
    let lastEmit = 0;
    let lastHead = { x: 0, y: 0 };

    // Custom properties switch instantly, so the stems ease their own ink
    // colour over the same window as the CSS theme transition.
    let themeFrom: RGB = base;
    let themeTo: RGB = base;
    let themeStart = 0;

    const readColor = (animate = false) => {
      const raw = getComputedStyle(document.documentElement)
        .getPropertyValue("--ink")
        .trim();
      const hex = raw.replace("#", "");
      if (hex.length !== 6) return;
      const n = parseInt(hex, 16);
      const next: RGB = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
      if (animate && !reduced) {
        themeFrom = base;
        themeTo = next;
        themeStart = performance.now();
      } else {
        themeStart = 0;
        base = next;
        color = base.join(", ");
      }
    };

    const stepThemeColor = (now: number) => {
      if (!themeStart) return;
      const p = Math.min(1, Math.max(0, (now - themeStart) / THEME_MS));
      const e = p * p * (3 - 2 * p);
      base = [
        Math.round(themeFrom[0] + (themeTo[0] - themeFrom[0]) * e),
        Math.round(themeFrom[1] + (themeTo[1] - themeFrom[1]) * e),
        Math.round(themeFrom[2] + (themeTo[2] - themeFrom[2]) * e),
      ];
      color = base.join(", ");
      if (p >= 1) themeStart = 0;
    };

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      draw(performance.now());
    };

    const animating = () =>
      !reduced && (themeStart > 0 || coarse || presence > 0.001 || amp > 0.001 || pointer !== null || ripples.length > 0);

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

    const draw = (now: number) => {
      stepThemeColor(now);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const margin = width >= 768 ? 80 : 20;
      const navH = width >= 768 ? 80 : 64;
      const x0 = ((margin % SPACING) + SPACING) % SPACING;
      const y0 = navH % SPACING;

      const eased = easeOutCubic(Math.min(1, Math.max(0, presence)));
      const blobOn = !reduced && eased > 0.001;
      const ripplesOn = !reduced && ripples.length > 0;
      const drift = !reduced && coarse;
      const phase = (now % DRIFT_LOOP_MS) / DRIFT_LOOP_MS;
      const sec = now / 1000;
      const fieldR = radius * (1 + swell);
      const ampE = amp * amp * (3 - 2 * amp);
      const half = coarse ? STEM_MAX_HALF_TOUCH : STEM_MAX_HALF;

      ctx.lineWidth = STEM_WIDTH;
      ctx.lineCap = "round";

      for (let y = y0; y <= height + SPACING; y += SPACING) {
        for (let x = x0; x <= width + SPACING; x += SPACING) {
          let s = 0; // stem half-height as a share of the maximum
          let a = 0;
          let c: string | null = null;
          let heatP = 0;

          if (blobOn) {
            let rest = 1;
            for (let i = 0; i < lobes.length; i++) {
              const l = lobes[i];
              const dx = x - l.x;
              const dy = y - l.y;
              const lr = fieldR * LOBES[i].r;
              const reach = lr * 1.3;
              const d2 = dx * dx + dy * dy;
              if (d2 > reach * reach) continue;
              const d = Math.sqrt(d2);
              const ang = Math.atan2(dy, dx);
              const wobble =
                1 +
                WOBBLE_A * Math.sin(3 * ang + sec * 0.9 + i * 1.7) +
                WOBBLE_B * Math.sin(5 * ang - sec * 0.65 + i * 2.9);
              const u = d / (lr * wobble);
              if (u >= 1) continue;
              const f = (1 - u * u) * (1 - u * u) * LOBES[i].w;
              rest *= 1 - f;
            }
            const field = (1 - rest) * eased * ampE;
            if (field > 0.002) {
              // Low-frequency drift along the columns plus a per-stem offset keeps
              // the heights organic (audio-like) while the x positions stay on the grid.
              const n =
                0.6 * Math.sin(x * 0.045 + y * 0.021 + sec * 1.5) +
                0.4 * Math.sin(x * 0.12 - sec * 1.05 + hash(x, y) * 6.283);
              const v = 1 - STEM_VARIATION * (0.5 - 0.5 * n);
              s = field * v;
              a = Math.min(1, field * EDGE_ALPHA_GAIN);
              heatP = Math.pow(field, HEAT_CURVE);
            }
          }

          if (ripplesOn) {
            for (const rp of ripples) {
              const age = now - rp.born;
              const ring = (RIPPLE_SPEED * age) / 1000;
              const d = Math.hypot(x - rp.x, y - rp.y);
              const off = d - ring;
              if (Math.abs(off) > RIPPLE_WIDTH * 2.2) continue;
              const life = 1 - age / RIPPLE_LIFE_MS;
              const attack = Math.min(1, age / RIPPLE_ATTACK_MS);
              const env =
                Math.exp(-(off * off) / (RIPPLE_WIDTH * RIPPLE_WIDTH)) *
                rp.amp *
                life *
                life *
                (attack * attack * (3 - 2 * attack)) *
                (1 / (1 + ring / 420));
              // A bump travelling outwards; the x term shifts the phase across
              // columns so the crests lean like a sound wave moving over the stems.
              const wave = Math.cos((off / RIPPLE_WAVELENGTH) * Math.PI * 2 + x * RIPPLE_PHASE_X);
              const crest = Math.max(0, wave) * env;
              s = Math.max(s, Math.min(1, RIPPLE_STEM_GAIN * crest));
              a = Math.max(a, Math.min(1, crest * RIPPLE_ALPHA));
              heatP = Math.max(heatP, Math.min(RIPPLE_HEAT_MAX, crest * RIPPLE_HEAT));
            }
          }

          if (heatP > 0) {
            const edge = Math.min(1, Math.max(0, (heatP - HEAT_FROM) / (HEAT_TO - HEAT_FROM)));
            const w = edge * edge * (3 - 2 * edge);
            if (w > 0.002) {
              const R = Math.round(base[0] + (SIGNAL[0] - base[0]) * w);
              const G = Math.round(base[1] + (SIGNAL[1] - base[1]) * w);
              const B = Math.round(base[2] + (SIGNAL[2] - base[2]) * w);
              c = `${R}, ${G}, ${B}`;
              a = Math.min(a, HEAT_MAX_ALPHA * Math.min(1, heatP * 1.4 + 0.15));
            }
          }

          if (drift) {
            const travel = (x + y * 0.6) / (width + height * 0.6);
            const wave = 0.5 + 0.5 * Math.sin((phase - travel) * Math.PI * 2);
            const k = Math.pow(wave, 5) * 0.55;
            if (k > 0.01) {
              const n = 0.5 + 0.5 * Math.sin(x * 0.09 + hash(x, y) * 6.283);
              s = Math.max(s, 0.55 * k * (1 - STEM_VARIATION * 0.5 * (1 - n)));
              a = Math.max(a, 0.7 * k);
            }
          }

          const h = s * half;
          if (h < MIN_STEM_HALF || a < 0.01) continue;
          // Snap x to the device pixel centre so a 1px stem stays crisp.
          const sx = (Math.floor(x * dpr) + 0.5) / dpr;
          ctx.strokeStyle = `rgba(${c ?? color}, ${Math.min(1, a * Math.min(1, h / 3))})`;
          ctx.beginPath();
          ctx.moveTo(sx, y - h);
          ctx.lineTo(sx, y + h);
          ctx.stroke();
        }
      }

      if (blobOn) {
        const head = lobes[0];
        const fade = eased * (0.35 + 0.65 * ampE) * (1 - Math.min(1, swell / SWELL_MAX) * 0.35);
        ctx.save();
        ctx.lineWidth = 1;
        ctx.setLineDash(RING_DASH);
        ctx.strokeStyle = `rgba(${SIGNAL.join(", ")}, ${RING_ALPHA * fade})`;
        ctx.beginPath();
        ctx.arc(head.x, head.y, fieldR * LOBES[0].r * RING_RADIUS, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
        ctx.fillStyle = `rgba(${SIGNAL.join(", ")}, ${0.9 * eased})`;
        ctx.beginPath();
        ctx.arc(head.x, head.y, 2, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = (now: number) => {
      frame = 0;
      const dt = lastTime ? Math.min(64, now - lastTime) : 16;
      lastTime = now;

      if (!reduced) {
        if (pointer) {
          presence = Math.min(1, presence + dt / FADE_IN_MS);
        } else if (presence > 0) {
          presence = Math.max(0, presence - dt / fadeOutMs);
        }

        const moving = pointer !== null && now - lastMove < IDLE_MS;
        if (moving) amp = Math.min(1, amp + dt / AMP_IN_MS);
        else if (amp > 0) amp = Math.max(0, amp - dt / SETTLE_MS);

        if (presence > 0 || pointer) {
          const sub = dt > 20 ? 2 : 1;
          for (let s = 0; s < sub; s++) stepLobes(dt / 1000 / sub);
          const head = lobes[0];
          const moved = Math.hypot(head.x - lastHead.x, head.y - lastHead.y);
          lastHead = { x: head.x, y: head.y };
          const speed = Math.hypot(head.vx, head.vy);
          const targetSwell = Math.min(1, speed / SWELL_SPEED) * SWELL_MAX;
          swell += (targetSwell - swell) * (1 - Math.exp(-dt / 140));

          if (pointer) {
            travelled += moved;
            if (travelled >= RIPPLE_SPACING && now - lastEmit >= RIPPLE_MIN_GAP_MS && speed > 60) {
              ripples.push({
                x: head.x,
                y: head.y,
                born: now,
                amp: Math.min(RIPPLE_AMP_MAX, RIPPLE_AMP_MIN + speed / 6000),
              });
              if (ripples.length > RIPPLE_MAX) ripples.shift();
              travelled = 0;
              lastEmit = now;
            }
          }
        }

        while (ripples.length > 0 && now - ripples[0].born > RIPPLE_LIFE_MS) ripples.shift();
      }

      draw(now);
      schedule();
    };

    function schedule() {
      if (frame || !visible || document.hidden) {
        if (!animating()) lastTime = 0;
        return;
      }
      if (animating()) {
        frame = requestAnimationFrame(tick);
      } else {
        lastTime = 0;
      }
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
        for (const l of lobes) {
          l.x = next.x;
          l.y = next.y;
          l.vx = 0;
          l.vy = 0;
        }
        lastHead = { x: next.x, y: next.y };
        travelled = 0;
        swell = 0;
      }
      if (next.kind === "touch") {
        radius = TOUCH_INFLUENCE;
        fadeOutMs = TOUCH_FADE_OUT_MS;
      } else {
        radius = MOUSE_INFLUENCE;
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
        ripples.length = 0;
      }
      draw(performance.now());
      schedule();
    };
    const onTouchQuery = () => {
      coarse = touchQuery.matches;
      draw(performance.now());
      schedule();
    };

    const themeObserver = new MutationObserver(() => {
      readColor(true);
      draw(performance.now());
      schedule();
    });
    const colorScheme = window.matchMedia("(prefers-color-scheme: dark)");
    const onScheme = () => {
      readColor(true);
      draw(performance.now());
      schedule();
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
