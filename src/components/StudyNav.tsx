"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import type { StudySection } from "@/lib/case-study-types";

/** In-page nav width. Kept inside the usual 200–240px range. */
export const STUDY_NAV_WIDTH = 220;

function SectionLinks({
  sections,
  active,
  onNavigate,
}: {
  sections: StudySection[];
  active: string;
  onNavigate?: (event: MouseEvent<HTMLAnchorElement>) => void;
}) {
  return (
    <ul className="flex flex-col border-l border-line">
      {sections.map((section) => {
        const current = section.id === active;
        return (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              aria-current={current ? "location" : undefined}
              onClick={onNavigate}
              className={`t-small -ml-px block border-l-2 py-1.5 pl-3 transition-colors duration-150 ${
                current
                  ? "border-signal font-medium text-ink"
                  : "border-transparent text-ink-3 hover:text-ink"
              }`}
            >
              {section.label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function StudyNav({ sections }: { sections: StudySection[] }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState("");
  const activeLabel = sections.find((section) => section.id === active)?.label;

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const navHeight =
        parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--nav-h")) || 0;
      // Matches the page's scroll-padding so a heading brought to the top counts as current.
      const offset = navHeight + 40;
      const nodes = sections
        .map((section) => document.getElementById(section.id))
        .filter((node): node is HTMLElement => node !== null);
      if (nodes.length === 0) return;

      const canScroll = document.documentElement.scrollHeight > window.innerHeight + 2;
      const atEnd =
        canScroll && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let next = "";
      if (atEnd) next = nodes[nodes.length - 1].id;
      else {
        for (const node of nodes) {
          if (node.getBoundingClientRect().top <= offset) next = node.id;
        }
        if (!next) {
          const reading = nodes.find((node) => node.getBoundingClientRect().bottom > offset);
          next = reading?.id ?? "";
        }
      }
      setActive((current) => (current === next ? current : next));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [sections]);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel || !active || !window.matchMedia("(min-width: 768px)").matches) return;
    const link = panel.querySelector<HTMLElement>(
      `[data-study-nav="desktop"] a[href="#${CSS.escape(active)}"]`,
    );
    if (!link) return;
    const panelRect = panel.getBoundingClientRect();
    const linkRect = link.getBoundingClientRect();
    if (linkRect.top < panelRect.top + 4) {
      panel.scrollTop -= panelRect.top + 4 - linkRect.top;
    } else if (linkRect.bottom > panelRect.bottom - 4) {
      panel.scrollTop += linkRect.bottom - (panelRect.bottom - 4);
    }
  }, [active]);

  const closeMobile = (event: MouseEvent<HTMLAnchorElement>) => {
    const details = event.currentTarget.closest("details");
    if (details) details.open = false;
  };

  return (
    <div
      ref={panelRef}
      className="md:sticky md:top-[calc(var(--nav-h)+24px)] md:col-start-2 md:row-start-1 md:max-h-[calc(100dvh-var(--nav-h)-48px)] md:w-[var(--study-nav)] md:max-w-[var(--study-nav)] md:self-start md:overflow-y-auto md:overscroll-contain md:py-1 md:pr-1 md:[scrollbar-color:var(--line)_transparent] md:[scrollbar-width:thin]"
    >
      <details className="group border-y border-line md:hidden">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-3 [&::-webkit-details-marker]:hidden">
          <span className="t-label shrink-0 text-ink-3">On this page</span>
          <span className="flex min-w-0 items-center gap-3">
            {activeLabel ? <span className="t-small truncate text-ink">{activeLabel}</span> : null}
            <span
              aria-hidden
              className="t-small shrink-0 text-ink-3 transition-transform duration-150 group-open:rotate-180"
            >
              ↓
            </span>
          </span>
        </summary>
        <nav aria-label="On this page" className="pb-4">
          <SectionLinks sections={sections} active={active} onNavigate={closeMobile} />
        </nav>
      </details>

      <nav aria-label="On this page" data-study-nav="desktop" className="hidden md:block">
        <p className="t-label mb-3 pl-3 text-ink-3">On this page</p>
        <SectionLinks sections={sections} active={active} />
      </nav>
    </div>
  );
}
