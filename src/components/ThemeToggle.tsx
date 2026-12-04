"use client";

import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

const getSnapshot = () =>
  document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
const getServerSnapshot = () => "light";

/**
 * Icon-only light/dark toggle for the nav bars. The glyph is one half-filled
 * circle that turns over in dark mode (CSS, from html[data-theme]), so it is
 * right on first paint; React only drives aria-pressed. The label is fixed
 * ("Dark mode") and aria-pressed carries the state.
 */
export function ThemeIconToggle({ className = "" }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <button
      type="button"
      aria-label="Dark mode"
      aria-pressed={theme === "dark"}
      onClick={() => window.__setTheme?.(theme === "dark" ? "light" : "dark")}
      className={`inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink-3 transition-colors duration-150 hover:text-ink md:size-9 ${className}`}
    >
      <svg
        aria-hidden
        focusable={false}
        viewBox="0 0 18 18"
        className="theme-icon size-[18px]"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.25}
      >
        <circle cx={9} cy={9} r={6.5} />
        <path d="M9 2.5a6.5 6.5 0 0 1 0 13z" fill="currentColor" stroke="none" />
      </svg>
    </button>
  );
}

export function UseSystemTheme({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.__setTheme?.(null)}
      className={`cursor-pointer underline-offset-4 hover:underline ${className}`}
    >
      Use system setting
    </button>
  );
}
