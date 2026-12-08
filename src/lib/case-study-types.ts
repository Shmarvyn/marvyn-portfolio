export type BlockLayout = "full" | "columns";

export type StudyImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  animated?: boolean;
};

export type StudyBlock = (
  | { type: "meta"; items: { label: string; value: string }[] }
  | { type: "metrics"; items: { number: string; label: string }[] }
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "paragraph"; text: string; kicker?: boolean }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string; attribution?: string }
  | { type: "image"; image: StudyImage; label?: string; caption?: string }
  | { type: "grid"; images: StudyImage[] }
  | { type: "tiles"; items: { image: StudyImage; label: string }[] }
  | { type: "video"; vimeoId: string; title: string }
) & { layout?: BlockLayout };

export type CaseStudy = {
  slug: string;
  title: string;
  lede?: string;
  blocks: StudyBlock[];
};

export const ADDABLE_BLOCKS = [
  { type: "paragraph", label: "Text" },
  { type: "heading", label: "Heading" },
  { type: "image", label: "Image" },
  { type: "grid", label: "Image row" },
  { type: "quote", label: "Quote" },
  { type: "metrics", label: "Metrics" },
] as const;

export type AddableBlockType = (typeof ADDABLE_BLOCKS)[number]["type"];
