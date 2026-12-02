"use client";

import { useEffect, useRef } from "react";

const SPACING = 64;
const REST_RADIUS = 1.5; // 3px dots
const MAX_RADIUS = 6; // ~12px when fully lit
const REST_ALPHA = 0.2;
const MOUSE_INFLUENCE = 240;
const TOUCH_INFLUENCE = 120;
const MAX_PUSH = 26;
const FADE_IN_MS = 200;
const FADE_OUT_MS = 400;
const TOUCH_FADE_OUT_MS = 600;
const DRIFT_LOOP_MS = 12000;
const MAX_DPR = 2;

type Pointer = {
  x: number;
  y: number;
  kind: "mouse" | "touch";
};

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
    let frame = 0;
    let lastTime = 0;
    let visible = true;

    // Pointer state: target position, smoothed position, presence 0..1.
    let pointer: Pointer | null = null;
    let target = { x: 0, y: 0 };
    let smooth = { x: 0, y: 0 };
    let presence = 0;
    let fadeOutMs = FADE_OUT_MS;
    let radius = MOUSE_INFLUENCE;

    const readColor = () => {
      const raw = getComputedStyle(document.documentElement)
        .getPropertyValue("--ink")
        .trim();
      const hex = raw.replace("#", "");
      if (hex.length === 6) {
        const n = parseInt(hex, 16);
        color = `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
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

    const animating = () => !reduced && (coarse || presence > 0.001 || pointer !== null);

    const draw = (now: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const margin = width >= 768 ? 80 : 20;
      const navH = width >= 768 ? 80 : 64;
      const x0 = ((margin % SPACING) + SPACING) % SPACING;
      const y0 = navH % SPACING;

      const eased = easeOutCubic(Math.min(1, Math.max(0, presence)));
      const reactive = !reduced && eased > 0.001;
      const drift = !reduced && coarse;
      const phase = (now % DRIFT_LOOP_MS) / DRIFT_LOOP_MS;

      ctx.fillStyle = `rgba(${color}, ${REST_ALPHA})`;
      ctx.beginPath();
      const lit: { x: number; y: number; r: number; a: number }[] = [];

      for (let y = y0; y <= height + SPACING; y += SPACING) {
        for (let x = x0; x <= width + SPACING; x += SPACING) {
          let px = x;
          let py = y;
          let r = REST_RADIUS;
          let a = REST_ALPHA;

          if (reactive) {
            const dx = x - smooth.x;
            const dy = y - smooth.y;
            const d = Math.hypot(dx, dy);
            if (d < radius) {
              const t = easeOutCubic(1 - d / radius) * eased;
              const push = MAX_PUSH * t * (radius / MOUSE_INFLUENCE > 0.6 ? 1 : 0.6);
              if (d > 0.001) {
                px += (dx / d) * push;
                py += (dy / d) * push;
              }
              r = REST_RADIUS + (MAX_RADIUS - REST_RADIUS) * t;
              a = REST_ALPHA + (1 - REST_ALPHA) * t;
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
            lit.push({ x: px, y: py, r, a });
          }
        }
      }
      ctx.fill();

      for (const dot of lit) {
        ctx.fillStyle = `rgba(${color}, ${dot.a})`;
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
          const follow = 1 - Math.exp(-dt / 55);
          smooth.x += (target.x - smooth.x) * follow;
          smooth.y += (target.y - smooth.y) * follow;
        } else if (presence > 0) {
          presence = Math.max(0, presence - dt / fadeOutMs);
        }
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
      if (wasIdle) smooth = { x: next.x, y: next.y };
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
