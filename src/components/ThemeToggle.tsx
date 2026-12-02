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
 * Minimal light/dark switch with a mono label. The knob position is painted
 * from html[data-theme] in CSS (see .theme-switch) so it is right on first
 * paint; React state only drives aria-checked.
 */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <span aria-hidden className="t-label">
        Light / Dark
      </span>
      <button
        type="button"
        role="switch"
        aria-checked={theme === "dark"}
        aria-label="Dark theme"
        onClick={() => window.__setTheme?.(theme === "dark" ? "light" : "dark")}
        className="theme-switch"
      />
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
