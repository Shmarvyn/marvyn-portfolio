"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { GALLERY, type GalleryItem } from "@/lib/content";

// Desktop column widths at 1440 (5 / 3 / 4 of 12 columns), used to balance the
// masonry columns against their staggered top offsets.
const COLUMN_WIDTH = [519.333, 302, 410.667] as const;
const COLUMN_OFFSET = [0, 160, 80] as const;
const TILE_GAP = 48 + 44;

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
          className="t-nav cursor-pointer rounded-full border border-line px-4 py-2 hover:border-ink"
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
          <div
            className="relative max-w-full overflow-hidden rounded-[4px] border border-line bg-placeholder"
            style={{
              aspectRatio: item.width / item.height,
              height: `min(68svh, calc(min(86vw, 1000px) / ${item.width / item.height}))`,
            }}
          >
            <Image
              key={item.id}
              src={item.src}
              alt={item.alt}
              fill
              sizes="(min-width: 1024px) 1000px, 86vw"
              className="object-contain"
              priority
            />
          </div>
          <figcaption className="t-small text-center text-ink-2">
            {item.caption}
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
          className="t-nav cursor-pointer rounded-full border border-line px-5 py-3"
        >
          Previous
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          className="t-nav cursor-pointer rounded-full border border-line px-5 py-3"
        >
          Next
        </button>
      </div>
    </div>,
    document.body,
  );
}

// Fill the shortest column next so the sequence stays in project order and the
// grid ends at roughly the same height on desktop.
const COLUMNS = (() => {
  const columns: GalleryItem[][] = [[], [], []];
  const heights: number[] = [...COLUMN_OFFSET];
  for (const item of GALLERY) {
    const c = heights.indexOf(Math.min(...heights));
    columns[c].push(item);
    heights[c] += (COLUMN_WIDTH[c] * item.height) / item.width + TILE_GAP;
  }
  return columns;
})();

function Tile({
  item,
  onOpen,
}: {
  item: GalleryItem;
  onOpen: (index: number, opener: HTMLElement) => void;
}) {
  const index = GALLERY.indexOf(item);
  return (
    <li className="mb-8 break-inside-avoid md:mb-0">
      <button
        type="button"
        onClick={(event) => onOpen(index, event.currentTarget)}
        className="group flex w-full cursor-zoom-in flex-col gap-[10px] text-left"
        aria-label={`Open image ${index + 1} of ${GALLERY.length}: ${item.caption}`}
      >
        <div className="relative w-full">
          <Image
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            sizes="(min-width: 768px) 40vw, 50vw"
            className="h-auto w-full rounded-[4px] border border-line bg-placeholder transition-opacity duration-200 group-hover:opacity-90"
          />
          <span
            aria-hidden
            className="t-label absolute bottom-5 left-5 rounded-full border border-line bg-page px-3 py-[6px] text-ink opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
          >
            View ↗
          </span>
        </div>
        <span className="t-small text-ink-3">{item.caption}</span>
      </button>
    </li>
  );
}

export function GalleryBrowser() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setOpenIndex(null);
    requestAnimationFrame(() => openerRef.current?.focus());
  }, []);

  const open = useCallback((index: number, opener: HTMLElement) => {
    openerRef.current = opener;
    setOpenIndex(index);
  }, []);

  return (
    <>
      <section aria-label="Gallery" className="page-x pb-24 md:pb-40">
        <ul className="columns-2 gap-x-4 md:hidden">
          {GALLERY.map((item) => (
            <Tile key={item.id} item={item} onOpen={open} />
          ))}
        </ul>
        <div className="hidden md:grid md:grid-cols-12 md:items-start md:gap-x-[var(--gutter)]">
          {COLUMNS.map((items, c) => (
            <ul key={c} className={`flex min-w-0 flex-col gap-12 ${COLUMN_STYLE[c]}`}>
              {items.map((item) => (
                <Tile key={item.id} item={item} onOpen={open} />
              ))}
            </ul>
          ))}
        </div>
      </section>

      {openIndex !== null && GALLERY[openIndex] && (
        <Lightbox items={GALLERY} index={openIndex} onClose={close} onIndex={setOpenIndex} />
      )}
    </>
  );
}
