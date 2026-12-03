"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { greetingText, type GreetingData } from "@/lib/greeting";
import { SITE } from "@/lib/content";

const DURATION_MS = 1600; // counter 00 -> 100 in steps of 5
const HOLD_MS = 260;
const FADE_MS = 260;
const GREETING_TIMEOUT_MS = 1500;
const STEPS = 20;

const MAJOR_EVERY = 5; // taller tick every 10%
const TICKS = Array.from({ length: 51 }, (_, i) => ({
  x: i * 2,
  major: i % MAJOR_EVERY === 0,
}));

function Ticks({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      focusable={false}
      viewBox="0 0 100 12"
      preserveAspectRatio="none"
      className={`absolute inset-0 size-full overflow-visible ${className ?? ""}`}
    >
      {TICKS.map((tick) => (
        <line
          key={tick.x}
          x1={tick.x}
          x2={tick.x}
          y1={12}
          y2={tick.major ? 0 : 6}
          stroke="currentColor"
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
        />
      ))}
      <line
        x1={0}
        x2={100}
        y1={12}
        y2={12}
        stroke="currentColor"
        strokeWidth={1}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/**
 * "Quiet ruler" intro: faint dot lattice, a mono counter on a tick ruler, a
 * greeting pill and a Skip control. It only runs when the head script in the
 * root layout flagged this session (html[data-intro="on"]), so the first
 * paint is already correct (theme and overlay) and the page is untouched for
 * reduced-motion visitors, repeat views and no-JS.
 */
export function Loader() {
  const [value, setValue] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [greeting, setGreeting] = useState<string | null>(null);
  const skipRef = useRef<HTMLButtonElement>(null);
  const finishRef = useRef<() => void>(() => {});

  const finish = useCallback(() => finishRef.current(), []);

  useEffect(() => {
    const root = document.documentElement;
    if (root.getAttribute("data-intro") !== "on") return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const hidden: HTMLElement[] = [];
    for (const child of Array.from(document.body.children)) {
      if (child instanceof HTMLElement && child.id !== "intro" && child.tagName !== "SCRIPT") {
        child.setAttribute("inert", "");
        hidden.push(child);
      }
    }
    skipRef.current?.focus();

    let frame = 0;
    let timers: number[] = [];
    let done = false;
    const start = performance.now();

    const end = () => {
      if (done) return;
      done = true;
      cancelAnimationFrame(frame);
      timers.forEach(window.clearTimeout);
      timers = [];
      setLeaving(true);
      timers.push(
        window.setTimeout(() => {
          root.removeAttribute("data-intro");
          for (const el of hidden) el.removeAttribute("inert");
          if (previouslyFocused && previouslyFocused !== document.body) {
            previouslyFocused.focus?.();
          }
        }, FADE_MS),
      );
    };
    finishRef.current = end;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / DURATION_MS);
      const eased = 1 - Math.pow(1 - t, 2);
      const next = Math.min(100, (100 / STEPS) * Math.floor(eased * STEPS + (t >= 1 ? 1 : 0)));
      setValue(next);
      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setValue(100);
        timers.push(window.setTimeout(end, HOLD_MS));
      }
    };
    frame = requestAnimationFrame(tick);

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") end();
      else if (event.key === "Tab") {
        event.preventDefault();
        skipRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);

    const hour = new Date().getHours();
    const fallback = window.setTimeout(() => setGreeting((g) => g ?? greetingText(null, hour)), 0);
    const controller = new AbortController();
    const abort = window.setTimeout(() => controller.abort(), GREETING_TIMEOUT_MS);
    fetch("/api/greeting", {
      signal: controller.signal,
      cache: "no-store",
      credentials: "omit",
    })
      .then((response) => (response.ok ? (response.json() as Promise<GreetingData>) : null))
      .then((data) => {
        if (data && !done) setGreeting(greetingText(data, hour));
      })
      .catch(() => {})
      .finally(() => window.clearTimeout(abort));

    return () => {
      done = true;
      cancelAnimationFrame(frame);
      timers.forEach(window.clearTimeout);
      window.clearTimeout(abort);
      window.clearTimeout(fallback);
      controller.abort();
      document.removeEventListener("keydown", onKey);
      for (const el of hidden) el.removeAttribute("inert");
    };
  }, []);

  return (
    <div
      id="intro"
      role="dialog"
      aria-modal="true"
      aria-label="Loading"
      className={`fixed inset-0 z-[90] flex-col bg-page text-ink transition-opacity ease-out ${
        leaving ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
      style={{ transitionDuration: `${FADE_MS}ms` }}
    >
      <div aria-hidden className="intro-lattice absolute inset-0" />

      <div className="page-x relative flex h-[var(--nav-h)] shrink-0 items-center justify-between">
        <span className="t-wordmark">{SITE.name}</span>
        <button
          ref={skipRef}
          type="button"
          onClick={finish}
          className="t-label -mr-1 cursor-pointer rounded-full border border-ink px-4 py-[9px] transition-colors duration-150 hover:bg-ink hover:text-page"
        >
          Skip<span className="sr-only"> intro</span>
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center px-7">
        <div className="w-[min(400px,100%)]">
          <p className="t-label text-ink">Loading</p>
          <div className="relative mt-5 h-[12px]" role="presentation">
            <div className="absolute inset-0 text-line">
              <Ticks />
            </div>
            <div
              className="absolute inset-0 text-ink"
              style={{ clipPath: `inset(-2px ${100 - value}% -2px 0)` }}
            >
              <Ticks />
            </div>
            <div
              aria-hidden
              className="absolute bottom-0 transition-[left] duration-100 ease-out"
              style={{ left: `${value}%` }}
            >
              <span className="t-label absolute -top-[34px] -translate-x-1/2 text-signal tabular-nums">
                {value}%
              </span>
              <span className="absolute -top-[18px] left-0 h-[30px] w-px -translate-x-1/2 bg-signal" />
              <span className="absolute -top-[21px] left-0 size-[6px] -translate-x-1/2 rounded-full bg-signal" />
            </div>
          </div>
          <div aria-hidden className="t-label mt-3 flex justify-between text-ink">
            <span>00</span>
            <span>100</span>
          </div>
        </div>
      </div>

      <div className="page-x relative flex shrink-0 flex-col items-center gap-5 pb-8 md:pb-10">
        <p
          aria-live="polite"
          className={`t-small flex max-w-full items-center gap-3 rounded-full border border-line bg-subtle px-5 py-[11px] text-ink transition-opacity duration-300 ${
            greeting ? "opacity-100" : "opacity-0"
          }`}
        >
          <span aria-hidden className="size-2 shrink-0 rounded-full bg-signal" />
          <span>{greeting ?? "\u00a0"}</span>
        </p>
        <p className="t-label self-start text-ink-3">Shown once per session</p>
      </div>
    </div>
  );
}
