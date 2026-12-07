import Image from "next/image";
import type { StudyBlock, StudyImage } from "@/lib/case-studies";
import { Stat } from "./ui";

const COLUMN =
  "(min-width: 1440px) 1280px, (min-width: 768px) calc(100vw - 160px), calc(100vw - 40px)";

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
}: {
  image: StudyImage;
  label?: string;
  caption?: string;
  sizes: string;
  preload?: boolean;
}) {
  return (
    <figure className={`flex flex-col gap-3 ${frameClass(image)}`}>
      {label ? <p className="t-label text-ink-3">{label}</p> : null}
      <StudyImageView image={image} sizes={sizes} preload={preload} />
      {caption ? <figcaption className="t-small text-center text-ink-3">{caption}</figcaption> : null}
    </figure>
  );
}

function sideBySide(images: StudyImage[]) {
  return images.length !== 3 && images.every((image) => image.width <= 1800 && image.height <= 1400);
}

export function CaseStudyBlocks({ blocks }: { blocks: StudyBlock[] }) {
  const firstVisual = blocks.findIndex((block) => block.type === "image" || block.type === "grid");

  return (
    <div className="page-x flex flex-col gap-8 md:gap-12">
      {blocks.map((block, index) => {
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
              <h2 key={key} className={long ? "t-h3 max-w-[40rem]" : "t-h2 max-w-[40rem]"}>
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
              sizes={COLUMN}
              preload={index === firstVisual}
            />
          );
        }
        if (block.type === "grid") {
          const columns = sideBySide(block.images);
          const sizes = columns
            ? "(min-width: 1440px) 628px, (min-width: 768px) calc((100vw - 184px) / 2), calc(100vw - 40px)"
            : COLUMN;
          return (
            <ul key={key} className={`grid gap-4 md:gap-6 ${columns ? "md:grid-cols-2" : ""}`}>
              {block.images.map((image, imageIndex) => (
                <li key={image.src} className={frameClass(image)}>
                  <StudyImageView
                    image={image}
                    sizes={sizes}
                    preload={index === firstVisual && imageIndex === 0}
                  />
                </li>
              ))}
            </ul>
          );
        }
        if (block.type === "tiles") {
          return (
            <ul key={key} className="grid grid-cols-1 gap-8 sm:grid-cols-3">
              {block.items.map((item) => (
                <li key={item.label} className="flex flex-col items-start gap-4">
                  <StudyImageView
                    image={item.image}
                    sizes="180px"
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
}
