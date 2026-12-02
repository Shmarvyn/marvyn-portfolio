"use client";

import { useEffect, useRef } from "react";

const SPACING = 40;
const REST_RADIUS = 1; // 2px dots
const MAX_RADIUS = 3.75; // ~7.5px when fully lit
const REST_ALPHA = 0.2;
const HEAT_MAX_ALPHA = 0.92;
const MOUSE_INFLUENCE = 240;
const TOUCH_INFLUENCE = 120;
const MAX_PUSH = 16;
const FADE_IN_MS = 200;
const FADE_OUT_MS = 400;
const TOUCH_FADE_OUT_MS = 600;
const DRIFT_LOOP_MS = 12000;
const MAX_DPR = 2;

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
const BLOB_PUSH = 0.45; // share of MAX_PUSH used by the blob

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
const RIPPLE_PUSH = 3;
const RIPPLE_SCALE = 0.5;
const RIPPLE_ALPHA = 0.6;
const RIPPLE_HEAT = 0.55;
const RIPPLE_HEAT_MAX = 0.3;

type RGB = [number, number, number];

// Gradient stops by field strength: 0 = outer edge, 1 = blob core. Same colors
// in light and dark. Colors are blended in OKLab so mid-tones stay clean.
const HEAT_STOPS: [number, string][] = [
  [0, "#F85D54"],
  [0.5, "#EFB356"],
  [1, "#F291C3"],
];
const HEAT_STEPS = 64;
// Below this field strength dots are still the neutral colour; the heat tint
// eases in over HEAT_EDGE so the outer ring fades back to the base lattice.
const HEAT_EDGE = 0.22;
const HEAT_CURVE = 1.3; // >1 keeps the core tight

const hexToRgb = (hex: string): RGB => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

const srgbToLinear = (v: number) => {
  const c = v / 255;
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
};
const linearToSrgb = (v: number) => {
  const c = v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - 0.055;
  return Math.round(Math.min(1, Math.max(0, c)) * 255);
};

function rgbToOklab([r, g, b]: RGB): RGB {
  const lr = srgbToLinear(r);
  const lg = srgbToLinear(g);
  const lb = srgbToLinear(b);
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

function oklabToRgb([L, A, B]: RGB): RGB {
  const l = Math.pow(L + 0.3963377774 * A + 0.2158037573 * B, 3);
  const m = Math.pow(L - 0.1055613458 * A - 0.0638541728 * B, 3);
  const s = Math.pow(L - 0.0894841775 * A - 1.291485548 * B, 3);
  return [
    linearToSrgb(4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s),
    linearToSrgb(-1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s),
    linearToSrgb(-0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s),
  ];
}

function buildHeatLut(stops: [number, string][]): RGB[] {
  const parsed = stops.map(([at, hex]) => [at, rgbToOklab(hexToRgb(hex))] as const);
  const lut: RGB[] = [];
  for (let i = 0; i < HEAT_STEPS; i++) {
    const t = i / (HEAT_STEPS - 1);
    let k = 1;
    while (k < parsed.length - 1 && parsed[k][0] < t) k++;
    const [a0, c0] = parsed[k - 1];
    const [a1, c1] = parsed[k];
    const f = Math.min(1, Math.max(0, (t - a0) / (a1 - a0)));
    lut.push(
      oklabToRgb([
        c0[0] + (c1[0] - c0[0]) * f,
        c0[1] + (c1[1] - c0[1]) * f,
        c0[2] + (c1[2] - c0[2]) * f,
      ]),
    );
  }
  return lut;
}

const HEAT_LUT = buildHeatLut(HEAT_STOPS);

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

    const lobes: Lobe[] = LOBES.map(() => ({ x: 0, y: 0, vx: 0, vy: 0 }));
    const ripples: Ripple[] = [];
    let travelled = 0;
    let lastEmit = 0;
    let lastHead = { x: 0, y: 0 };

    const readColor = () => {
      const raw = getComputedStyle(document.documentElement)
        .getPropertyValue("--ink")
        .trim();
      const hex = raw.replace("#", "");
      if (hex.length === 6) {
        const n = parseInt(hex, 16);
        base = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
        color = base.join(", ");
      }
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
      !reduced && (coarse || presence > 0.001 || pointer !== null || ripples.length > 0);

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
      const pushScale = radius / MOUSE_INFLUENCE > 0.6 ? 1 : 0.6;

      ctx.fillStyle = `rgba(${color}, ${REST_ALPHA})`;
      ctx.beginPath();
      const lit: { x: number; y: number; r: number; a: number; c: string | null }[] = [];

      for (let y = y0; y <= height + SPACING; y += SPACING) {
        for (let x = x0; x <= width + SPACING; x += SPACING) {
          let px = x;
          let py = y;
          let r = REST_RADIUS;
          let a = REST_ALPHA;
          let c: string | null = null;
          let heatP = 0;

          if (blobOn) {
            let rest = 1;
            let dirX = 0;
            let dirY = 0;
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
              if (d > 0.001) {
                dirX += (dx / d) * f;
                dirY += (dy / d) * f;
              }
            }
            const field = (1 - rest) * eased;
            if (field > 0.002) {
              const dl = Math.hypot(dirX, dirY);
              const push = MAX_PUSH * BLOB_PUSH * pushScale * field;
              if (dl > 0.001) {
                const norm = Math.min(1, dl) / dl;
                px += dirX * norm * push;
                py += dirY * norm * push;
              }
              r = REST_RADIUS + (MAX_RADIUS - REST_RADIUS) * field;
              a = REST_ALPHA + (1 - REST_ALPHA) * field;
              heatP = Math.pow(field, HEAT_CURVE);
            }
          }

          if (ripplesOn) {
            for (const rp of ripples) {
              const age = now - rp.born;
              const ring = (RIPPLE_SPEED * age) / 1000;
              const dx = x - rp.x;
              const dy = y - rp.y;
              const d = Math.hypot(dx, dy);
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
              const wave = Math.cos((off / RIPPLE_WAVELENGTH) * Math.PI * 2);
              if (d > 0.001) {
                px += (dx / d) * wave * env * RIPPLE_PUSH * pushScale;
                py += (dy / d) * wave * env * RIPPLE_PUSH * pushScale;
              }
              const crest = Math.max(0, wave) * env;
              r = Math.max(r, REST_RADIUS + (MAX_RADIUS - REST_RADIUS) * Math.min(1, RIPPLE_SCALE * crest));
              a = Math.max(a, REST_ALPHA + (1 - REST_ALPHA) * Math.min(1, crest * RIPPLE_ALPHA));
              heatP = Math.max(heatP, Math.min(RIPPLE_HEAT_MAX, crest * RIPPLE_HEAT));
            }
          }

          if (heatP > 0) {
            const edge = Math.min(1, heatP / HEAT_EDGE);
            const w = edge * edge * (3 - 2 * edge);
            if (w > 0.002) {
              const rgb = HEAT_LUT[Math.min(HEAT_STEPS - 1, Math.round(heatP * (HEAT_STEPS - 1)))];
              const R = Math.round(base[0] + (rgb[0] - base[0]) * w);
              const G = Math.round(base[1] + (rgb[1] - base[1]) * w);
              const B = Math.round(base[2] + (rgb[2] - base[2]) * w);
              c = `${R}, ${G}, ${B}`;
              a = Math.min(a, REST_ALPHA + (HEAT_MAX_ALPHA - REST_ALPHA) * Math.min(1, heatP * 1.4 + 0.15));
            }
          }

          if (drift) {
            const travel = (x + y * 0.6) / (width + height * 0.6);
            const wave = 0.5 + 0.5 * Math.sin((phase - travel) * Math.PI * 2);
            const k = Math.pow(wave, 5) * 0.55;
            if (k > 0.01) {
              r = Math.max(r, REST_RADIUS + (MAX_RADIUS - REST_RADIUS) * 0.55 * k);
              a = Math.max(a, REST_ALPHA + (1 - REST_ALPHA) * 0.7 * k);
            }
          }

          if (r === REST_RADIUS && a === REST_ALPHA && px === x && py === y) {
            ctx.moveTo(px + r, py);
            ctx.arc(px, py, r, 0, Math.PI * 2);
          } else {
            lit.push({ x: px, y: py, r, a, c });
          }
        }
      }
      ctx.fill();

      for (const dot of lit) {
        ctx.fillStyle = `rgba(${dot.c ?? color}, ${dot.a})`;
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.r, 0, Math.PI * 2);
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
      readColor();
      draw(performance.now());
    });
    const colorScheme = window.matchMedia("(prefers-color-scheme: dark)");
    const onScheme = () => {
      readColor();
      draw(performance.now());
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
