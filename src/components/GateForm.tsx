"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "./Button";

export function GateForm({ next, initialError }: { next: string; initialError: boolean }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState(initialError);
  const [visible, setVisible] = useState(false);
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (initialError) inputRef.current?.focus();
  }, [initialError]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const password = inputRef.current?.value ?? "";
    setPending(true);
    try {
      const response = await fetch("/api/unlock", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ password, next }),
      });
      if (response.ok) {
        // Hard navigation: the client router may hold a prefetched redirect to
        // this gate for the target URL, which would bounce the visitor back.
        window.location.replace(next);
        return;
      }
      setError(true);
    } catch {
      setError(true);
    }
    setPending(false);
    inputRef.current?.focus();
    inputRef.current?.select();
  }

  return (
    <form
      method="post"
      action="/api/unlock"
      onSubmit={onSubmit}
      className="flex flex-col gap-3"
      noValidate
    >
      <input type="hidden" name="next" value={next} />
      <label htmlFor="gate-password" className="t-small font-medium text-ink">
        Password
      </label>
      <div
        className={`flex items-center rounded-[4px] border bg-page transition-shadow ${
          error
            ? "border-signal shadow-[0_0_0_1px_var(--signal)]"
            : "border-ink-3 focus-within:border-ink focus-within:shadow-[0_0_0_1px_var(--ink)]"
        }`}
      >
        <input
          ref={inputRef}
          id="gate-password"
          name="password"
          type={visible ? "text" : "password"}
          autoComplete="current-password"
          autoFocus
          required
          aria-invalid={error}
          aria-describedby={error ? "gate-error" : undefined}
          onChange={() => error && setError(false)}
          placeholder="Enter password"
          className="t-body h-12 min-w-0 flex-1 bg-transparent px-4 text-ink outline-none placeholder:text-ink-3"
        />
        <button
          type="button"
          aria-pressed={visible}
          onClick={() => setVisible((v) => !v)}
          className="t-small mr-1 cursor-pointer rounded-full px-3 py-2 text-ink-2 hover:text-ink"
        >
          {visible ? "Hide" : "Show"}
          <span className="sr-only"> password</span>
        </button>
      </div>

      <div className="min-h-5" aria-live="polite">
        {error && (
          <p id="gate-error" role="alert" className="t-small flex items-center gap-2 text-ink">
            <span aria-hidden className="size-2 shrink-0 rounded-full bg-signal" />
            Incorrect password. Please try again.
          </p>
        )}
      </div>

      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Checking…" : "Unlock selected work"}
      </Button>
    </form>
  );
}
