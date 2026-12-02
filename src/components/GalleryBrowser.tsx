"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  GALLERY,
  GALLERY_CATEGORIES,
  type GalleryCategory,
  type GalleryItem,
  type GalleryRatio,
} from "@/lib/content";
import { Chip, Placeholder } from "./ui";

const RATIO: Record<GalleryRatio, string> = {
  landscape: "aspect-[3/2]",
  square: "aspect-square",
  portrait: "aspect-[4/5]",
  tall: "aspect-[2/3]",
};

// Desktop tiles use the Figma heights (200 / 300 / 375 / 450) against the
// 5 / 3 / 4 column widths at 1440, expressed as aspect ratios so they scale.
const TILE_HEIGHT: Record<GalleryRatio, number> = {
  landscape: 200,
  square: 300,
  portrait: 375,
  tall: 450,
};
const COLUMN_WIDTH = [519.333, 302, 410.667] as const;
const RATIO_VALUE: Record<GalleryRatio, number> = {
  landscape: 3 / 2,
  square: 1,
  portrait: 4 / 5,
  tall: 2 / 3,
};

const COLUMN_STYLE = [
  "md:col-span-5",
  "md:col-span-3 md:pt-40",
  "md:col-span-4 md:pt-20",
] as const;

function Lightbox({
  items,
  index,
  onClose,
  onIndex,
}: {
  items: GalleryItem[];
  index: number;
  onClose: () => void;
  onIndex: (next: number) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const item = items[index];
  const count = items.length;

  const go = useCallback(
    (delta: number) => onIndex((index + delta + count) % count),
    [index, count, onIndex],
  );

  useEffect(() => {
    const page = document.getElementById("page");
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    page?.setAttribute("inert", "");
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      page?.removeAttribute("inert");
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      else if (event.key === "ArrowRight") go(1);
      else if (event.key === "ArrowLeft") go(-1);
      else if (event.key === "Tab") {
        const focusable = document.querySelectorAll<HTMLElement>("[data-lightbox] button");
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  return createPortal(
    <div
      data-lightbox
      role="dialog"
      aria-modal="true"
      aria-label={`Image ${index + 1} of ${count}`}
      className="fixed inset-0 z-[80] flex flex-col bg-page"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="flex h-[var(--nav-h)] shrink-0 items-center justify-between px-5 md:px-20">
        <p className="t-label text-ink-3">
          {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="t-nav cursor-pointer rounded-[4px] border border-line px-4 py-2 hover:border-ink"
        >
          Close
        </button>
      </div>

      <div
        className="flex min-h-0 flex-1 items-center justify-center gap-4 px-5 pb-4 md:gap-8 md:px-20"
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous image"
          className="t-h3 hidden size-12 shrink-0 cursor-pointer place-items-center rounded-full border border-line hover:border-ink md:grid"
        >
          ←
        </button>
        <figure className="flex max-h-full min-h-0 flex-col items-center gap-3">
          <Placeholder
            label="Image"
            style={{
              aspectRatio: RATIO_VALUE[item.ratio],
              height: `min(68svh, calc(min(86vw, 1000px) / ${RATIO_VALUE[item.ratio]}))`,
            }}
          />
          <figcaption className="t-small text-ink-2">
            {item.caption} · {item.category}
          </figcaption>
        </figure>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next image"
          className="t-h3 hidden size-12 shrink-0 cursor-pointer place-items-center rounded-full border border-line hover:border-ink md:grid"
        >
          →
        </button>
      </div>

      <div className="flex justify-center gap-3 pb-6 md:hidden">
        <button
          type="button"
          onClick={() => go(-1)}
          className="t-nav cursor-pointer rounded-[4px] border border-line px-5 py-3"
        >
          Previous
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          className="t-nav cursor-pointer rounded-[4px] border border-line px-5 py-3"
        >
          Next
        </button>
      </div>
    </div>,
    document.body,
  );
}

export function GalleryBrowser() {
  const [filter, setFilter] = useState<"All" | GalleryCategory>("All");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const columns = useMemo(
    () =>
      [0, 1, 2].map((c) =>
        GALLERY.filter((item) => item.column === c && (filter === "All" || item.category === filter)),
      ),
    [filter],
  );
  const flat = useMemo(() => columns.flat(), [columns]);

  const close = useCallback(() => {
    setOpenIndex(null);
    requestAnimationFrame(() => openerRef.current?.focus());
  }, []);

  return (
    <>
      <div className="page-x pb-12 md:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-12 md:gap-x-[var(--gutter)]">
          <div
            role="group"
            aria-label="Filter gallery"
            className="flex flex-wrap gap-2 md:col-span-9 md:col-start-4"
          >
            {(["All", ...GALLERY_CATEGORIES] as const).map((category) => (
              <Chip key={category} active={filter === category} onClick={() => setFilter(category)}>
                {category}
              </Chip>
            ))}
          </div>
        </div>
      </div>

      <section aria-label="Gallery" className="page-x pb-24 md:pb-40">
        <p className="sr-only" aria-live="polite">
          Showing {flat.length} {flat.length === 1 ? "image" : "images"}
        </p>
        <div className="columns-2 gap-x-4 md:grid md:columns-auto md:grid-cols-12 md:items-start md:gap-x-[var(--gutter)]">
          {columns.map((items, c) => (
            <ul
              key={c}
              className={`contents md:flex md:min-w-0 md:flex-col md:gap-12 ${COLUMN_STYLE[c]}`}
            >
              {items.map((item) => {
                const flatIndex = flat.indexOf(item);
                return (
                  <li key={item.id} className="mb-8 break-inside-avoid md:mb-0">
                    <button
                      type="button"
                      onClick={(event) => {
                        openerRef.current = event.currentTarget;
                        setOpenIndex(flatIndex);
                      }}
                      className="group flex w-full cursor-zoom-in flex-col gap-[10px] text-left"
                      aria-label={`Open image: ${item.caption} (${item.category})`}
                    >
                      <Placeholder
                        label="Image"
                        className={`w-full transition-colors duration-200 group-hover:bg-sunken md:aspect-(--ar) ${RATIO[item.ratio]}`}
                        style={
                          {
                            "--ar": COLUMN_WIDTH[c] / TILE_HEIGHT[item.ratio],
                          } as React.CSSProperties
                        }
                      />
                      <span className="t-small text-ink-3">{item.caption}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          ))}
        </div>
      </section>

      {openIndex !== null && flat[openIndex] && (
        <Lightbox items={flat} index={openIndex} onClose={close} onIndex={setOpenIndex} />
      )}
    </>
  );
}
