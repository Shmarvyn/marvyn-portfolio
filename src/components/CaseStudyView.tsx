"use client";

import Image from "next/image";
import { useMemo, useState, type CSSProperties } from "react";
import { caseStudySections, type StudyBlock, type StudyImage } from "@/lib/case-study-types";
import { ImageLightbox } from "./ImageLightbox";
import { STUDY_NAV_WIDTH, StudyNav } from "./StudyNav";
import { Stat } from "./ui";

const CONTENT_MAX = 1200;

function columnSizes(hasNav: boolean) {
  const margin = "clamp(32px, 5.556vw, 80px)";
  const gutter = "clamp(16px, 1.667vw, 24px)";
  if (hasNav) {
    return `(min-width: 1604px) ${CONTENT_MAX}px, (min-width: 768px) calc(100vw - 2 * ${margin} - ${STUDY_NAV_WIDTH}px - ${gutter}), calc(100vw - 40px)`;
  }
  return `(min-width: 1360px) ${CONTENT_MAX}px, (min-width: 768px) calc(100vw - 2 * ${margin}), calc(100vw - 40px)`;
}

function halfColumnSizes(hasNav: boolean) {
  const margin = "clamp(32px, 5.556vw, 80px)";
  const gutter = "clamp(16px, 1.667vw, 24px)";
  if (hasNav) {
    return `(min-width: 1604px) 588px, (min-width: 768px) calc((100vw - 2 * ${margin} - ${STUDY_NAV_WIDTH}px - 2 * ${gutter}) / 2), calc(100vw - 40px)`;
  }
  return `(min-width: 1360px) 588px, (min-width: 768px) calc((100vw - 2 * ${margin} - ${gutter}) / 2), calc(100vw - 40px)`;
}

/** Level-2 headings that open a hi-fidelity design section. */
function isHiFiHeading(text: string) {
  return /^hi(?:gh)?[\s-]+fidelity\b/i.test(text.trim());
}

function hiFiFlags(blocks: StudyBlock[]): boolean[] {
  return blocks.reduce<boolean[]>((flags, block) => {
    const previous = flags.length > 0 ? flags[flags.length - 1] : false;
    const on =
      block.type === "heading" && block.level === 2 ? isHiFiHeading(block.text) : previous;
    flags.push(on);
    return flags;
  }, []);
}

function StudyImageView({
  image,
  sizes,
  preload = false,
  icon = false,
}: {
  image: StudyImage;
  sizes: string;
  preload?: boolean;
  icon?: boolean;
}) {
  return (
    <Image
      src={image.src}
      alt={image.alt}
      width={image.width}
      height={image.height}
      quality={image.animated ? undefined : 90}
      unoptimized={image.animated}
      sizes={icon ? "32px" : sizes}
      preload={preload}
      className={`h-auto rounded-[4px] border border-line bg-placeholder ${icon ? "w-full max-w-[32px]" : "w-full"}`}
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
    <figure className="flex w-full flex-col gap-3">
      {label ? <p className="t-label text-ink-3">{label}</p> : null}
      <ZoomableImage image={image} sizes={sizes} preload={preload} onOpen={onOpen} />
      {caption ? <figcaption className="t-small text-center text-ink-3">{caption}</figcaption> : null}
    </figure>
  );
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

function ScreenWithCaption({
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
  const text = caption ?? label;
  const kicker = caption && label ? label : undefined;
  return (
    <figure className="grid w-full grid-cols-1 items-start gap-4 md:grid-cols-2 md:gap-x-[var(--gutter)]">
      <ZoomableImage image={image} sizes={sizes} preload={preload} onOpen={onOpen} />
      <figcaption className="flex flex-col gap-2 md:pt-1">
        {kicker ? <p className="t-label text-ink-3">{kicker}</p> : null}
        {text ? <p className="t-body text-ink-2">{text}</p> : null}
      </figcaption>
    </figure>
  );
}

function studyImages(blocks: StudyBlock[]) {
  const images: StudyImage[] = [];
  const starts: number[] = [];
  for (const block of blocks) {
    starts.push(images.length);
    if (block.type === "image") images.push(block.image);
    else if (block.type === "grid") images.push(...block.images);
    else if (block.type === "columns") images.push(...block.items.map((item) => item.image));
    else if (block.type === "tiles") images.push(...block.items.map((item) => item.image));
  }
  return { images, starts };
}

function ZoomableImage({
  image,
  sizes,
  preload = false,
  icon = false,
  onOpen,
}: {
  image: StudyImage;
  sizes: string;
  preload?: boolean;
  icon?: boolean;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      aria-label={`Enlarge: ${image.alt}`}
      className={`block cursor-zoom-in text-left ${icon ? "w-full max-w-[32px]" : "w-full max-w-full"}`}
    >
      <StudyImageView image={image} sizes={sizes} preload={preload} icon={icon} />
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
  const firstVisual = blocks.findIndex(
    (block) => block.type === "image" || block.type === "grid" || block.type === "columns",
  );
  const hasNav = sections.length > 0;
  const column = columnSizes(hasNav);
  const half = halfColumnSizes(hasNav);
  const hiFi = hiFiFlags(blocks);

  return (
    <div
      style={{ "--study-nav": `${STUDY_NAV_WIDTH}px` } as CSSProperties}
      className={hasNav ? "study-frame" : "study-frame study-frame-solo"}
    >
      {hasNav ? <StudyNav sections={sections} /> : null}
      <div className="flex w-full min-w-0 flex-col gap-8 md:col-start-1 md:row-start-1 md:gap-12">
      {groupBlocks(blocks).map((row) => {
        const paired = placedHalf(row[0].block);
        return (
          <div
            key={row.map((item) => item.index).join("-")}
            className={
              paired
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
        if (block.type === "quotes") {
          return (
            <ul key={key} className="grid w-full grid-cols-1 gap-4 md:grid-cols-3 md:gap-x-[var(--gutter)]">
              {block.items.map((text) => (
                <li key={text}>
                  <blockquote className="h-full rounded-[4px] border border-line p-5">
                    <p className="t-body text-ink">{text}</p>
                  </blockquote>
                </li>
              ))}
            </ul>
          );
        }
        if (block.type === "image") {
          const beside = hiFi[index] && Boolean(block.label || block.caption);
          const openImage = () => setOpen({ signature, index: starts[index] });
          if (beside) {
            return (
              <ScreenWithCaption
                key={key}
                image={block.image}
                label={block.label}
                caption={block.caption}
                sizes={half}
                preload={index === firstVisual}
                onOpen={openImage}
              />
            );
          }
          return (
            <Figure
              key={key}
              image={block.image}
              label={block.label}
              caption={block.caption}
              sizes={column}
              preload={index === firstVisual}
              onOpen={openImage}
            />
          );
        }
        if (block.type === "columns") {
          return (
            <div key={key} className="flex w-full flex-col gap-4">
              {block.label ? <p className="t-label text-ink-3">{block.label}</p> : null}
              <ul className="grid w-full grid-cols-1 gap-8 md:grid-cols-2 md:gap-x-[var(--gutter)]">
                {block.items.map((item, itemIndex) => (
                  <li key={`${item.image.src}-${itemIndex}`}>
                    <figure className="flex w-full flex-col gap-3">
                      <ZoomableImage
                        image={item.image}
                        sizes={half}
                        preload={index === firstVisual && itemIndex === 0}
                        onOpen={() => setOpen({ signature, index: starts[index] + itemIndex })}
                      />
                      {item.caption ? (
                        <figcaption className="t-small text-center text-ink-3">{item.caption}</figcaption>
                      ) : null}
                    </figure>
                  </li>
                ))}
              </ul>
            </div>
          );
        }
        if (block.type === "grid") {
          const columns = block.layout === "columns";
          const sizes = columns
            ? `(min-width: 1604px) 588px, (min-width: 768px) calc((100vw - 2 * clamp(32px, 5.556vw, 80px) - ${hasNav ? `${STUDY_NAV_WIDTH}px - clamp(16px, 1.667vw, 24px) - ` : ""}24px) / 2), calc((100vw - 56px) / 2)`
            : column;
          return (
            <ul key={key} className={`grid w-full gap-4 md:gap-6 ${columns ? "md:grid-cols-2" : ""}`}>
              {block.images.map((image, imageIndex) => (
                <li key={`${image.src}-${imageIndex}`} className="w-full">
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
                    icon
                    image={item.image}
                    sizes="32px"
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
