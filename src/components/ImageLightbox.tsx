"use client";

import Image from "next/image";
import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import type { StudyImage } from "@/lib/case-study-types";

function visibleButtons(dialog: HTMLElement) {
  return [...dialog.querySelectorAll<HTMLButtonElement>("button")].filter(
    (button) => !button.disabled && button.tabIndex !== -1 && button.getClientRects().length > 0,
  );
}

export function ImageLightbox({
  images,
  index,
  onIndex,
  onClose,
}: {
  images: StudyImage[];
  index: number;
  onIndex: (index: number) => void;
  onClose: () => void;
}) {
  const labelId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const count = images.length;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const inerted: Element[] = [];
    for (const child of document.body.children) {
      if (child === dialog || child.hasAttribute("inert")) continue;
      child.setAttribute("inert", "");
      inerted.push(child);
    }

    dialog.querySelector<HTMLElement>("[data-lightbox-close]")?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      for (const element of inerted) element.removeAttribute("inert");
      previous?.focus();
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        if (count < 2) return;
        const delta = event.key === "ArrowLeft" ? -1 : 1;
        onIndex((index + delta + count) % count);
        return;
      }
      if (event.key !== "Tab") return;
      const items = visibleButtons(dialog);
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || !dialog.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !dialog.contains(active))) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [count, index, onClose, onIndex]);

  const image = images[index];
  if (!image) return null;
  const single = images.length < 2;

  const stepButton = (delta: -1 | 1, className: string) => (
    <button
      type="button"
      disabled={single}
      onClick={() => onIndex((index + delta + images.length) % images.length)}
      className={`t-small pointer-events-auto min-h-11 items-center justify-center gap-2 rounded-full border border-line bg-page px-4 text-ink hover:border-ink disabled:cursor-default disabled:opacity-40 ${className}`}
    >
      {delta < 0 ? "← Previous" : "Next →"}
    </button>
  );

  return createPortal(
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={labelId}
      className="fixed inset-0 z-[110] text-ink"
    >
      <button
        type="button"
        tabIndex={-1}
        aria-label="Close"
        className="absolute inset-0 cursor-default bg-page"
        onClick={onClose}
      />
      <div className="pointer-events-none relative flex h-full flex-col">
        <header className="flex items-center justify-between gap-4 px-4 py-4 md:px-8">
          <p id={labelId} aria-live="polite" className="t-label pointer-events-auto text-ink-3">
            <span className="sr-only">{image.alt}. </span>
            {index + 1} / {images.length}
          </p>
          <button
            type="button"
            data-lightbox-close
            onClick={onClose}
            className="t-small pointer-events-auto inline-flex min-h-11 items-center justify-center rounded-full border border-line bg-page px-4 text-ink hover:border-ink"
          >
            Close
          </button>
        </header>

        <div className="relative flex min-h-0 flex-1 items-center justify-center px-4">
          {stepButton(-1, "absolute left-4 top-1/2 z-10 hidden -translate-y-1/2 md:inline-flex")}
          {stepButton(1, "absolute right-4 top-1/2 z-10 hidden -translate-y-1/2 md:inline-flex")}
          <div className="pointer-events-auto max-h-full max-w-full">
            <Image
              key={`${image.src}-${index}`}
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              quality={image.animated ? undefined : 90}
              unoptimized={image.animated}
              sizes="100vw"
              preload
              className="h-auto max-h-[calc(100dvh-7.5rem)] w-auto object-contain"
              style={{
                width: `min(calc(100vw - 2rem), calc((100dvh - 7.5rem) * ${image.width / image.height}))`,
                height: "auto",
                maxWidth: "none",
              }}
            />
          </div>
        </div>

        <div className="pointer-events-auto flex items-center justify-between gap-3 px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))] md:hidden">
          {stepButton(-1, "inline-flex flex-1")}
          {stepButton(1, "inline-flex flex-1")}
        </div>
      </div>
    </div>,
    document.body,
  );
}
