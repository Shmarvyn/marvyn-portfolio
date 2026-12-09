"use client";

import Image from "next/image";
import { useMemo, useState, type CSSProperties } from "react";
import { caseStudySections, type StudyBlock, type StudyImage } from "@/lib/case-study-types";
import { ImageLightbox } from "./ImageLightbox";
import { STUDY_NAV_WIDTH, StudyNav } from "./StudyNav";
import { Stat } from "./ui";

const FULL_COLUMN =
  "(min-width: 1440px) 1280px, (min-width: 768px) calc(100vw - 160px), calc(100vw - 40px)";
const NARROW_COLUMN = `(min-width: 768px) calc(min(100vw, 1920px) - 2 * clamp(32px, 5.556vw, 80px) - ${STUDY_NAV_WIDTH}px - clamp(16px, 1.667vw, 24px)), calc(100vw - 40px)`;

function frameClass(image: StudyImage) {
  return image.width < 480 ? "mx-auto w-fit max-w-full" : "w-full";
}

function StudyImageView({
  image,
  sizes,
  preload = false,
}: {
  image: StudyImage;
  sizes: string;
  preload?: boolean;
}) {
  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      quality={image.animated ? undefined : 90}
      unoptimized={image.animated}
      sizes={sizes}
      preload={preload}
      style={{ maxWidth: image.width }}
      className="h-auto w-full rounded-[4px] border border-line bg-placeholder"
    />
  );
}

function Figure({
  image,
  label,
  caption,
  sizes,
  preload = false,
  onOpen,
}: {
  image: StudyImage;
  label?: string;
  caption?: string;
  sizes: string;
  preload?: boolean;
  onOpen: () => void;
}) {
  return (
    <figure className={`flex flex-col gap-3 ${frameClass(image)}`}>
      {label ? <p className="t-label text-ink-3">{label}</p> : null}
      <ZoomableImage image={image} sizes={sizes} preload={preload} onOpen={onOpen} />
      {caption ? <figcaption className="t-small text-center text-ink-3">{caption}</figcaption> : null}
    </figure>
  );
}

function sideBySide(images: StudyImage[]) {
  return images.length !== 3 && images.every((image) => image.width <= 1800 && image.height <= 1400);
}

function placedHalf(block: StudyBlock) {
  return block.layout === "columns" && block.type !== "grid";
}

function groupBlocks(blocks: StudyBlock[]) {
  const rows: { block: StudyBlock; index: number }[][] = [];
  blocks.forEach((block, index) => {
    const last = rows[rows.length - 1];
    if (
      placedHalf(block) &&
      last &&
      last.every((item) => placedHalf(item.block)) &&
      last.length < 2
    ) {
      last.push({ block, index });
    } else {
      rows.push([{ block, index }]);
    }
  });
  return rows;
}

function studyImages(blocks: StudyBlock[]) {
  const images: StudyImage[] = [];
  const starts: number[] = [];
  for (const block of blocks) {
    starts.push(images.length);
    if (block.type === "image") images.push(block.image);
    else if (block.type === "grid") images.push(...block.images);
    else if (block.type === "tiles") images.push(...block.items.map((item) => item.image));
  }
  return { images, starts };
}

function ZoomableImage({
  image,
  sizes,
  preload = false,
  onOpen,
}: {
  image: StudyImage;
  sizes: string;
  preload?: boolean;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      aria-label={`Enlarge: ${image.alt}`}
      className="block w-full max-w-full cursor-zoom-in text-left"
    >
      <StudyImageView image={image} sizes={sizes} preload={preload} />
    </button>
  );
}

export function CaseStudyBlocks({ blocks }: { blocks: StudyBlock[] }) {
  const { images, starts } = studyImages(blocks);
  const { sections, headingIds } = useMemo(() => caseStudySections(blocks), [blocks]);
  const signature = images.map((image) => image.src).join("\0");
  const [open, setOpen] = useState<{ signature: string; index: number | null }>({
    signature: "",
    index: null,
  });
  const openIndex = open.signature === signature ? open.index : null;
  const firstVisual = blocks.findIndex((block) => block.type === "image" || block.type === "grid");
  const hasNav = sections.length > 0;
  const column = hasNav ? NARROW_COLUMN : FULL_COLUMN;

  return (
    <div
      style={{ "--study-nav": `${STUDY_NAV_WIDTH}px` } as CSSProperties}
      className={
        hasNav
          ? "page-x grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1fr)_var(--study-nav)] md:items-start md:gap-x-[var(--gutter)] md:gap-y-0"
          : "page-x flex flex-col gap-8 md:gap-12"
      }
    >
      {hasNav ? <StudyNav sections={sections} /> : null}
      <div className={`flex min-w-0 flex-col gap-8 md:gap-12 ${hasNav ? "md:col-start-1 md:row-start-1" : ""}`}>
      {groupBlocks(blocks).map((row) => {
        const half = placedHalf(row[0].block);
        return (
          <div
            key={row.map((item) => item.index).join("-")}
            className={
              half
                ? "grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-x-[var(--gutter)]"
                : "contents"
            }
          >
            {row.map(({ block, index }) => {
        const key = `${block.type}-${index}`;
        if (block.type === "meta") {
          return (
            <dl
              key={key}
              className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-x-[var(--gutter)]"
            >
              {block.items.map((item) => (
                <div key={item.label} className="flex flex-col gap-2 border-t border-ink pt-4">
                  <dt className="t-label text-ink-3">{item.label}</dt>
                  <dd className="t-body whitespace-pre-line font-medium">{item.value}</dd>
                </div>
              ))}
            </dl>
          );
        }
        if (block.type === "metrics") {
          return (
            <div
              key={key}
              className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 md:grid-cols-4 md:gap-x-[var(--gutter)]"
            >
              {block.items.map((item) => (
                <Stat key={`${item.number}-${item.label}`} number={item.number} label={item.label} />
              ))}
            </div>
          );
        }
        if (block.type === "heading") {
          const long = block.text.length > 90;
          if (block.level === 2) {
            return (
              <h2
                key={key}
                id={headingIds[index] ?? undefined}
                className={long ? "t-h3 max-w-[40rem]" : "t-h2 max-w-[40rem]"}
              >
                {block.text}
              </h2>
            );
          }
          return (
            <h3 key={key} className="t-h3 max-w-[40rem]">
              {block.text}
            </h3>
          );
        }
        if (block.type === "paragraph") {
          return (
            <p
              key={key}
              className={
                block.kicker
                  ? "t-label whitespace-pre-line text-ink-3"
                  : "t-body max-w-[40rem] whitespace-pre-line text-ink-2"
              }
            >
              {block.text}
            </p>
          );
        }
        if (block.type === "list") {
          return (
            <ul key={key} className="flex max-w-[40rem] flex-col gap-3">
              {block.items.map((item, itemIndex) => (
                <li key={`${index}-${itemIndex}`} className="t-body flex gap-3 text-ink-2">
                  <span aria-hidden>•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          );
        }
        if (block.type === "quote") {
          return (
            <blockquote key={key} className="max-w-[40rem] border-l border-ink pl-5">
              <p className="t-h3">{block.text}</p>
              {block.attribution ? (
                <footer className="t-small mt-3 text-ink-3">{block.attribution}</footer>
              ) : null}
            </blockquote>
          );
        }
        if (block.type === "image") {
          return (
            <Figure
              key={key}
              image={block.image}
              label={block.label}
              caption={block.caption}
              sizes={column}
              preload={index === firstVisual}
              onOpen={() => setOpen({ signature, index: starts[index] })}
            />
          );
        }
        if (block.type === "grid") {
          const columns =
            block.layout === "columns"
              ? true
              : block.layout === "full"
                ? false
                : sideBySide(block.images);
          const sizes = columns
            ? `(min-width: 768px) calc((${hasNav ? `min(100vw, 1920px) - 2 * clamp(32px, 5.556vw, 80px) - ${STUDY_NAV_WIDTH}px - clamp(16px, 1.667vw, 24px)` : "min(100vw, 1920px) - 160px"} - 24px) / 2), calc(100vw - 40px)`
            : column;
          return (
            <ul key={key} className={`grid gap-4 md:gap-6 ${columns ? "md:grid-cols-2" : ""}`}>
              {block.images.map((image, imageIndex) => (
                <li key={`${image.src}-${imageIndex}`} className={frameClass(image)}>
                  <ZoomableImage
                    image={image}
                    sizes={sizes}
                    preload={index === firstVisual && imageIndex === 0}
                    onOpen={() => setOpen({ signature, index: starts[index] + imageIndex })}
                  />
                </li>
              ))}
            </ul>
          );
        }
        if (block.type === "tiles") {
          return (
            <ul key={key} className="grid grid-cols-1 gap-8 sm:grid-cols-3">
              {block.items.map((item, itemIndex) => (
                <li key={item.label} className="flex flex-col items-start gap-4">
                  <ZoomableImage
                    image={item.image}
                    sizes="180px"
                    onOpen={() => setOpen({ signature, index: starts[index] + itemIndex })}
                  />
                  <p className="t-label text-ink-3">{item.label}</p>
                </li>
              ))}
            </ul>
          );
        }
        return (
          <div
            key={key}
            className="relative aspect-video w-full overflow-hidden rounded-[4px] border border-line bg-placeholder"
          >
            <iframe
              src={`https://player.vimeo.com/video/${block.vimeoId}`}
              title={block.title}
              className="absolute inset-0 h-full w-full"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            />
          </div>
        );
            })}
          </div>
        );
      })}
      </div>
      {openIndex !== null ? (
        <ImageLightbox
          images={images}
          index={openIndex}
          onIndex={(index) => setOpen({ signature, index })}
          onClose={() => setOpen({ signature, index: null })}
        />
      ) : null}
    </div>
  );
}
