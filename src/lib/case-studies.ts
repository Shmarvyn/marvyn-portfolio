/**
 * Product design case studies. The published copy lives in
 * src/data/case-studies.json. The editor writes that file; these helpers
 * read it on each request and check a save before it is written.
 */

import fs from "fs";
import path from "path";
import type { BlockLayout, CaseStudy, StudyBlock, StudyImage } from "./case-study-types";

export type { BlockLayout, CaseStudy, StudyBlock, StudyImage, StudySection } from "./case-study-types";

const DATA_FILE = path.join(process.cwd(), "src/data/case-studies.json");
const IMAGE_SRC = /^\/images\/product-design\/[a-z0-9-]+\/[A-Za-z0-9._-]+$/;

export function caseStudyFile(): string {
  return DATA_FILE;
}

export function readCaseStudies(): CaseStudy[] {
  const parsed = JSON.parse(fs.readFileSync(DATA_FILE, "utf8")) as unknown;
  if (!Array.isArray(parsed)) throw new Error("Case study file is not a list");
  return parsed as CaseStudy[];
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return readCaseStudies().find((study) => study.slug === slug);
}

export function writeCaseStudies(studies: CaseStudy[]): void {
  const directory = path.dirname(DATA_FILE);
  fs.mkdirSync(directory, { recursive: true });
  const temporary = path.join(directory, `.case-studies-${process.pid}.tmp`);
  fs.writeFileSync(temporary, `${JSON.stringify(studies, null, 2)}\n`);
  fs.renameSync(temporary, DATA_FILE);
}

function text(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.replace(/\r\n/g, "\n");
  if (trimmed.length > max) return null;
  return trimmed;
}

function layoutOf(value: unknown): BlockLayout | undefined {
  if (value === "columns" || value === "full") return value;
  return undefined;
}

function withLayout<T extends object>(block: T, layout: unknown): T & { layout?: BlockLayout } {
  const next = layoutOf(layout);
  return next ? { ...block, layout: next } : block;
}

function imageOf(value: unknown): StudyImage | null {
  if (!value || typeof value !== "object") return null;
  const image = value as Partial<StudyImage>;
  if (typeof image.src !== "string" || !IMAGE_SRC.test(image.src)) return null;
  if (typeof image.width !== "number" || typeof image.height !== "number") return null;
  if (image.width < 1 || image.height < 1 || image.width > 8000 || image.height > 8000) return null;
  const alt = text(image.alt, 500);
  if (alt === null) return null;
  return {
    src: image.src,
    width: Math.round(image.width),
    height: Math.round(image.height),
    alt,
    ...(image.animated === true ? { animated: true } : {}),
  };
}

function blockOf(value: unknown): StudyBlock | null {
  if (!value || typeof value !== "object") return null;
  const block = value as { type?: unknown; layout?: unknown };
  if (block.type === "meta" && Array.isArray((value as { items?: unknown }).items)) {
    const items = [];
    for (const item of (value as { items: unknown[] }).items) {
      if (!item || typeof item !== "object") return null;
      const label = text((item as { label?: unknown }).label, 80);
      const itemValue = text((item as { value?: unknown }).value, 400);
      if (!label || itemValue === null) return null;
      items.push({ label, value: itemValue });
    }
    if (items.length < 1 || items.length > 8) return null;
    return withLayout({ type: "meta" as const, items }, block.layout);
  }
  if (block.type === "metrics" && Array.isArray((value as { items?: unknown }).items)) {
    const items = [];
    for (const item of (value as { items: unknown[] }).items) {
      if (!item || typeof item !== "object") return null;
      const number = text((item as { number?: unknown }).number, 40);
      const label = text((item as { label?: unknown }).label, 160);
      if (!number || label === null) return null;
      items.push({ number, label });
    }
    if (items.length < 1 || items.length > 8) return null;
    return withLayout({ type: "metrics" as const, items }, block.layout);
  }
  if (block.type === "heading") {
    const heading = text((value as { text?: unknown }).text, 400);
    const rawLevel = (value as { level?: unknown }).level;
    const level: 2 | 3 | null = rawLevel === 3 ? 3 : rawLevel === 2 ? 2 : null;
    if (heading === null || level === null) return null;
    return withLayout({ type: "heading" as const, level, text: heading }, block.layout);
  }
  if (block.type === "paragraph") {
    const paragraph = text((value as { text?: unknown }).text, 8000);
    if (paragraph === null) return null;
    const kicker = (value as { kicker?: unknown }).kicker === true;
    return withLayout(
      { type: "paragraph" as const, text: paragraph, ...(kicker ? { kicker: true } : {}) },
      block.layout,
    );
  }
  if (block.type === "list" && Array.isArray((value as { items?: unknown }).items)) {
    const items = [];
    for (const item of (value as { items: unknown[] }).items) {
      const line = text(item, 500);
      if (line === null) return null;
      items.push(line);
    }
    if (items.length < 1 || items.length > 20) return null;
    return withLayout({ type: "list" as const, items }, block.layout);
  }
  if (block.type === "quote") {
    const quote = text((value as { text?: unknown }).text, 1000);
    if (quote === null) return null;
    const attribution = text((value as { attribution?: unknown }).attribution ?? "", 200);
    if (attribution === null) return null;
    return withLayout(
      {
        type: "quote" as const,
        text: quote,
        ...(attribution ? { attribution } : {}),
      },
      block.layout,
    );
  }
  if (block.type === "image") {
    const image = imageOf((value as { image?: unknown }).image);
    if (!image) return null;
    const label = text((value as { label?: unknown }).label ?? "", 80);
    const caption = text((value as { caption?: unknown }).caption ?? "", 400);
    if (label === null || caption === null) return null;
    return withLayout(
      {
        type: "image" as const,
        image,
        ...(label ? { label } : {}),
        ...(caption ? { caption } : {}),
      },
      block.layout,
    );
  }
  if (block.type === "columns" && Array.isArray((value as { items?: unknown }).items)) {
    const items = [];
    for (const item of (value as { items: unknown[] }).items) {
      if (!item || typeof item !== "object") return null;
      const image = imageOf((item as { image?: unknown }).image);
      const caption = text((item as { caption?: unknown }).caption ?? "", 400);
      if (!image || caption === null) return null;
      items.push({ image, ...(caption ? { caption } : {}) });
    }
    if (items.length < 1 || items.length > 4) return null;
    const label = text((value as { label?: unknown }).label ?? "", 80);
    if (label === null) return null;
    return withLayout(
      { type: "columns" as const, items, ...(label ? { label } : {}) },
      block.layout,
    );
  }
  if (block.type === "quotes" && Array.isArray((value as { items?: unknown }).items)) {
    const items = [];
    for (const item of (value as { items: unknown[] }).items) {
      const line = text(item, 1000);
      if (line === null) return null;
      items.push(line);
    }
    if (items.length < 1 || items.length > 6) return null;
    return withLayout({ type: "quotes" as const, items }, block.layout);
  }
  if (block.type === "grid" && Array.isArray((value as { images?: unknown }).images)) {
    const images = [];
    for (const image of (value as { images: unknown[] }).images) {
      const cleaned = imageOf(image);
      if (!cleaned) return null;
      images.push(cleaned);
    }
    if (images.length < 1 || images.length > 12) return null;
    return withLayout({ type: "grid" as const, images }, block.layout);
  }
  if (block.type === "tiles" && Array.isArray((value as { items?: unknown }).items)) {
    const items = [];
    for (const item of (value as { items: unknown[] }).items) {
      if (!item || typeof item !== "object") return null;
      const image = imageOf((item as { image?: unknown }).image);
      const label = text((item as { label?: unknown }).label, 80);
      if (!image || !label) return null;
      items.push({ image, label });
    }
    if (items.length < 1 || items.length > 6) return null;
    return withLayout({ type: "tiles" as const, items }, block.layout);
  }
  if (block.type === "video") {
    const vimeoId = text((value as { vimeoId?: unknown }).vimeoId, 20);
    const title = text((value as { title?: unknown }).title, 200);
    if (!vimeoId || !title || !/^\d+$/.test(vimeoId)) return null;
    return withLayout({ type: "video" as const, vimeoId, title }, block.layout);
  }
  return null;
}

export function sanitizeCaseStudy(slug: string, value: unknown): CaseStudy | null {
  if (!value || typeof value !== "object") return null;
  const input = value as { title?: unknown; lede?: unknown; blocks?: unknown };
  const title = text(input.title, 400);
  const lede = text(input.lede ?? "", 20000);
  if (!title || lede === null || !Array.isArray(input.blocks)) return null;
  if (input.blocks.length < 1 || input.blocks.length > 160) return null;
  const blocks: StudyBlock[] = [];
  for (const block of input.blocks) {
    const cleaned = blockOf(block);
    if (!cleaned) return null;
    blocks.push(cleaned);
  }
  return { slug, title, ...(lede ? { lede } : {}), blocks };
}
