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
  | {
      type: "columns";
      label?: string;
      items: { image: StudyImage; caption?: string }[];
    }
  | { type: "quotes"; items: string[] }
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

export type StudySection = { id: string; label: string };

/** In-page nav entries. Level-2 headings are the sections of a study. */
export function caseStudySections(blocks: StudyBlock[]): {
  sections: StudySection[];
  headingIds: Array<string | null>;
} {
  const seen = new Map<string, number>();
  const sections: StudySection[] = [];
  const headingIds = blocks.map((block) => {
    if (block.type !== "heading" || block.level !== 2) return null;
    const id = uniqueSectionId(block.text, seen);
    sections.push({ id, label: block.text.replace(/\s+/g, " ").trim() });
    return id;
  });
  return { sections, headingIds };
}

function uniqueSectionId(text: string, seen: Map<string, number>) {
  const base =
    text
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/&/g, " and ")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 48) || "section";
  const count = (seen.get(base) ?? 0) + 1;
  seen.set(base, count);
  return count === 1 ? base : `${base}-${count}`;
}
