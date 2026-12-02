"use client";

import { useSyncExternalStore } from "react";
import { MoonIcon, SunIcon } from "./icons";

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
 * Active state is painted from html[data-theme] in CSS (see .tt-btn) so it is
 * correct on first paint; React state only drives aria-pressed.
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <div
      role="group"
      aria-label="Color theme"
      className={`inline-flex shrink-0 items-center gap-[2px] rounded-full border border-line p-[3px] ${className}`}
    >
      {(["light", "dark"] as const).map((mode) => (
        <button
          key={mode}
          type="button"
          data-mode={mode}
          aria-pressed={theme === mode}
          aria-label={mode === "light" ? "Light theme" : "Dark theme"}
          onClick={() => window.__setTheme?.(mode)}
          className="tt-btn grid size-7 cursor-pointer place-items-center rounded-full transition-colors duration-150"
        >
          {mode === "light" ? <SunIcon /> : <MoonIcon />}
        </button>
      ))}
    </div>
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
