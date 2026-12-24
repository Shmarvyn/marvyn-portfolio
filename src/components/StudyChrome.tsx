"use client";

import Image from "next/image";
import { useState, type CSSProperties, type ReactNode } from "react";
import type { StudyImage, StudySection } from "@/lib/case-studies";
import { ImageLightbox } from "./ImageLightbox";
import { STUDY_NAV_WIDTH, StudyNav } from "./StudyNav";
import { Tag } from "./ui";

export const STUDY_SIZES =
  "(min-width: 1604px) 1200px, (min-width: 768px) calc(100vw - 2 * clamp(32px, 5.556vw, 80px) - 220px - clamp(16px, 1.667vw, 24px)), calc(100vw - 40px)";

export function Rule() {
  return <div className="h-px w-full bg-line" />;
}

export function LabelRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-6 md:grid-cols-[minmax(0,302px)_minmax(0,1fr)] md:gap-6">
      <p className="t-label text-ink-3">{label}</p>
      <div className="flex min-w-0 flex-col gap-6">{children}</div>
    </div>
  );
}

export function ZoomImage({
  image,
  sizes = STUDY_SIZES,
  className,
  onOpen,
  priority = false,
}: {
  image: StudyImage;
  sizes?: string;
  className?: string;
  onOpen: () => void;
  priority?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      aria-label={`Enlarge: ${image.alt}`}
      className="block w-full cursor-zoom-in text-left"
    >
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        quality={90}
        sizes={sizes}
        preload={priority}
        className={className ?? "h-auto w-full border border-line bg-placeholder object-contain"}
      />
    </button>
  );
}

export function StudyHeader({
  breadcrumb,
  title,
  tags,
  lede,
}: {
  breadcrumb: ReactNode;
  title: string;
  tags: string[];
  lede: ReactNode;
}) {
  return (
    <header className="page-x pt-[calc(var(--nav-h)+40px)] md:pt-[calc(var(--nav-h)+64px)]">
      <div className="flex w-full flex-col gap-10 md:gap-14">
        {breadcrumb}
        <h1 className="t-h1">{title}</h1>
        <div className="grid items-start gap-8 md:grid-cols-[minmax(0,302px)_minmax(0,302px)_minmax(0,1fr)] md:gap-6">
          <div className="flex flex-col gap-3">
            <p className="t-label text-ink-3">Scope</p>
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
          </div>
          <div className="t-lead text-ink-2 md:col-start-3">{lede}</div>
        </div>
      </div>
    </header>
  );
}

export function StudyMeta({ items }: { items: { label: string; value: ReactNode }[] }) {
  return (
    <dl className="grid grid-cols-2 gap-x-4 gap-y-8 pb-16 md:grid-cols-4 md:gap-x-6 md:pb-24">
      {items.map((item) => (
        <div key={item.label} className="flex flex-col gap-2.5 border-t border-ink pt-3">
          <dt className="t-label text-ink-3">{item.label}</dt>
          <dd className="t-body whitespace-pre-line">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function ApproachSteps({
  steps,
}: {
  steps: { n: string; title: string; detail: string }[];
}) {
  return (
    <>
      <img
        src="/images/product-design/nike-development-hub/approach-arrow.svg"
        alt=""
        width={1062}
        height={29}
        className="approach-arrow mt-8 h-auto w-full"
      />
      <ol
        className={`mt-8 grid grid-cols-2 gap-8 md:gap-6 ${
          steps.length === 3 ? "md:grid-cols-3" : "md:grid-cols-4"
        }`}
      >
        {steps.map((step) => (
          <li key={step.n} className="flex flex-col gap-3">
            <p className="t-label text-ink-3">{step.n}</p>
            <p className="t-h3">{step.title}</p>
            <p className="t-body text-ink-2">{step.detail}</p>
          </li>
        ))}
      </ol>
    </>
  );
}

export function useStudyLightbox(images: StudyImage[]) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const open = (image: StudyImage) => {
    const index = images.findIndex((item) => item.src === image.src);
    if (index >= 0) setOpenIndex(index);
  };
  const lightbox =
    openIndex !== null ? (
      <ImageLightbox
        images={images}
        index={openIndex}
        onIndex={setOpenIndex}
        onClose={() => setOpenIndex(null)}
      />
    ) : null;
  return { open, lightbox };
}

export function StudyFrame({
  sections,
  children,
  lightbox,
}: {
  sections: StudySection[];
  children: ReactNode;
  lightbox: ReactNode;
}) {
  return (
    <div style={{ "--study-nav": `${STUDY_NAV_WIDTH}px` } as CSSProperties} className="study-frame">
      <StudyNav sections={sections} />
      <div className="flex w-full min-w-0 flex-col md:col-start-1 md:row-start-1">{children}</div>
      {lightbox}
    </div>
  );
}
