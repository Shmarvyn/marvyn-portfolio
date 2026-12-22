"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ADDABLE_BLOCKS, type AddableBlockType, type CaseStudy, type StudyBlock, type StudyImage } from "@/lib/case-study-types";

const control =
  "t-small inline-flex min-h-11 items-center justify-center rounded-full border border-line px-3 text-ink-2 hover:border-ink hover:text-ink disabled:cursor-default disabled:opacity-40";
const controlOn = "t-small inline-flex min-h-11 items-center justify-center rounded-full border border-ink bg-ink px-3 text-page";
const field =
  "w-full rounded-[4px] border border-line bg-transparent px-3 py-2 text-ink outline-none";

const BLOCK_LABEL: Record<StudyBlock["type"], string> = {
  paragraph: "Text",
  heading: "Heading",
  image: "Image",
  grid: "Image row",
  columns: "Screen columns",
  quotes: "Quotes",
  quote: "Quote",
  metrics: "Metrics",
  meta: "Details",
  list: "List",
  tiles: "Tiles",
  video: "Video",
};

function moveItem<T>(items: T[], index: number, delta: number) {
  const next = index + delta;
  if (next < 0 || next >= items.length) return items;
  const copy = items.slice();
  const [item] = copy.splice(index, 1);
  copy.splice(next, 0, item);
  return copy;
}

function blankBlock(type: AddableBlockType): StudyBlock {
  if (type === "heading") return { type: "heading", level: 2, text: "" };
  if (type === "image") return { type: "image", image: { src: "", width: 1600, height: 900, alt: "" } };
  if (type === "grid") return { type: "grid", images: [] };
  if (type === "quote") return { type: "quote", text: "" };
  if (type === "metrics") return { type: "metrics", items: [{ number: "", label: "" }] };
  return { type: "paragraph", text: "" };
}

function imageRowColumns(block: Extract<StudyBlock, { type: "grid" }>) {
  return block.layout === "columns";
}

export function CaseStudyEditor({ study: initial }: { study: CaseStudy }) {
  const router = useRouter();
  const [study, setStudy] = useState(initial);
  const [keys, setKeys] = useState(() => initial.blocks.map(() => crypto.randomUUID()));
  const [status, setStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [error, setError] = useState("");

  function updateBlock(index: number, block: StudyBlock) {
    setStudy((current) => ({
      ...current,
      blocks: current.blocks.map((item, itemIndex) => (itemIndex === index ? block : item)),
    }));
    setStatus("idle");
  }

  function setLayout(index: number, layout: "full" | "columns") {
    const block = study.blocks[index];
    if (block.type === "grid") {
      updateBlock(index, { ...block, layout });
      return;
    }
    if (layout === "columns") {
      updateBlock(index, { ...block, layout: "columns" });
      return;
    }
    updateBlock(index, { ...block, layout: undefined });
  }

  function move(index: number, delta: number) {
    setStudy((current) => ({ ...current, blocks: moveItem(current.blocks, index, delta) }));
    setKeys((current) => moveItem(current, index, delta));
    setStatus("idle");
  }

  function remove(index: number) {
    setStudy((current) => ({
      ...current,
      blocks: current.blocks.filter((_, itemIndex) => itemIndex !== index),
    }));
    setKeys((current) => current.filter((_, itemIndex) => itemIndex !== index));
    setStatus("idle");
  }

  function insert(index: number, type: AddableBlockType) {
    setStudy((current) => ({
      ...current,
      blocks: [...current.blocks.slice(0, index), blankBlock(type), ...current.blocks.slice(index)],
    }));
    setKeys((current) => [...current.slice(0, index), crypto.randomUUID(), ...current.slice(index)]);
    setStatus("idle");
  }

  async function upload(file: File): Promise<StudyImage | null> {
    const body = new FormData();
    body.set("file", file);
    const response = await fetch(`/api/case-studies/${study.slug}/images`, { method: "POST", body });
    const payload = (await response.json().catch(() => null)) as { image?: StudyImage; error?: string } | null;
    if (!response.ok || !payload?.image) {
      setStatus("error");
      setError(payload?.error ?? "The image could not be added.");
      return null;
    }
    setStatus("idle");
    setError("");
    return payload.image;
  }

  async function save() {
    setStatus("saving");
    setError("");
    const response = await fetch(`/api/case-studies/${study.slug}`, {
      method: "PUT",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ title: study.title, lede: study.lede ?? "", blocks: study.blocks }),
    });
    const payload = (await response.json().catch(() => null)) as { study?: CaseStudy; error?: string } | null;
    if (!response.ok || !payload?.study) {
      setStatus("error");
      setError(payload?.error ?? "Save failed.");
      return;
    }
    setStudy(payload.study);
    setKeys((current) =>
      payload.study && payload.study.blocks.length === current.length
        ? current
        : (payload.study?.blocks ?? []).map(() => crypto.randomUUID()),
    );
    setStatus("saved");
    router.refresh();
  }

  return (
    <div className="pb-24">
      <header className="page-x flex flex-col gap-6 pt-[calc(var(--nav-h)+40px)] md:pt-[calc(var(--nav-h)+64px)]">
        <div className="flex items-baseline justify-between gap-4">
          <Link href={`/product-design/${study.slug}`} className="t-small text-ink-2 underline-offset-4 hover:underline">
            ← Case study
          </Link>
          <p className="t-label text-ink-3">Editing</p>
        </div>
        <label className="flex flex-col gap-2">
          <span className="t-label text-ink-3">Title</span>
          <textarea
            value={study.title}
            rows={2}
            onChange={(event) => {
              setStudy((current) => ({ ...current, title: event.target.value }));
              setStatus("idle");
            }}
            className={`${field} t-h1 resize-y`}
          />
        </label>
        <label className="flex max-w-[40rem] flex-col gap-2">
          <span className="t-label text-ink-3">Introduction</span>
          <textarea
            value={study.lede ?? ""}
            rows={5}
            onChange={(event) => {
              setStudy((current) => ({ ...current, lede: event.target.value }));
              setStatus("idle");
            }}
            className={`${field} t-body resize-y text-ink-2 md:t-lead`}
          />
        </label>
      </header>

      <div className="page-x mt-10 flex flex-col gap-8 md:mt-14">
        {study.blocks.map((block, index) => (
          <section key={keys[index]} className="flex flex-col gap-4 border-t border-line pt-4">
            <div className="flex flex-wrap items-center gap-2">
              <p className="t-label mr-auto text-ink-3">{BLOCK_LABEL[block.type]}</p>
              <button type="button" className={control} disabled={index === 0} onClick={() => move(index, -1)}>
                Up
              </button>
              <button
                type="button"
                className={control}
                disabled={index === study.blocks.length - 1}
                onClick={() => move(index, 1)}
              >
                Down
              </button>
              <LayoutControl block={block} onChange={(layout) => setLayout(index, layout)} />
              <button type="button" className={control} onClick={() => remove(index)}>
                Remove
              </button>
            </div>
            <BlockFields
              block={block}
              onChange={(next) => updateBlock(index, next)}
              upload={upload}
            />
            <AddRow onAdd={(type) => insert(index + 1, type)} />
          </section>
        ))}
        {study.blocks.length === 0 ? <AddRow onAdd={(type) => insert(0, type)} /> : null}
      </div>

      <div className="page-x sticky bottom-0 z-40 mt-8 border-t border-line bg-page py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            className={controlOn}
            onClick={save}
            disabled={status === "saving" || study.blocks.length === 0}
          >
            {status === "saving" ? "Saving" : "Save"}
          </button>
          <p className="t-small text-ink-3" role="status">
            {status === "saved"
              ? "Saved to the case study. A refresh of the page shows it."
              : status === "error"
                ? error
                : "Saves into the case study file the site renders."}
          </p>
        </div>
      </div>
    </div>
  );
}

function AddRow({ onAdd }: { onAdd: (type: AddableBlockType) => void }) {
  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Add a block">
      <span className="t-label text-ink-3">Add</span>
      {ADDABLE_BLOCKS.map((item) => (
        <button key={item.type} type="button" className={control} onClick={() => onAdd(item.type)}>
          {item.label}
        </button>
      ))}
    </div>
  );
}

function LayoutControl({
  block,
  onChange,
}: {
  block: StudyBlock;
  onChange: (layout: "full" | "columns") => void;
}) {
  const columns = block.type === "grid" ? imageRowColumns(block) : block.layout === "columns";
  const fullLabel = block.type === "grid" ? "Stacked" : "Full width";
  return (
    <div className="flex gap-2" role="group" aria-label="Layout">
      <button type="button" className={columns ? control : controlOn} onClick={() => onChange("full")} aria-pressed={!columns}>
        {fullLabel}
      </button>
      <button type="button" className={columns ? controlOn : control} onClick={() => onChange("columns")} aria-pressed={columns}>
        Two columns
      </button>
    </div>
  );
}

function BlockFields({
  block,
  onChange,
  upload,
}: {
  block: StudyBlock;
  onChange: (block: StudyBlock) => void;
  upload: (file: File) => Promise<StudyImage | null>;
}) {
  if (block.type === "paragraph") {
    return (
      <div className="flex flex-col gap-3">
        <textarea
          value={block.text}
          rows={4}
          onChange={(event) => onChange({ ...block, text: event.target.value })}
          className={`${field} t-body resize-y text-ink-2`}
          aria-label="Text"
        />
        <label className="t-small flex items-center gap-2 text-ink-2">
          <input
            type="checkbox"
            checked={block.kicker === true}
            onChange={(event) => onChange({ ...block, ...(event.target.checked ? { kicker: true } : { kicker: undefined }) })}
          />
          Small label
        </label>
      </div>
    );
  }
  if (block.type === "heading") {
    return (
      <div className="flex flex-col gap-3">
        <div className="flex gap-2" role="group" aria-label="Heading level">
          <button type="button" className={block.level === 2 ? controlOn : control} onClick={() => onChange({ ...block, level: 2 })}>
            Heading
          </button>
          <button type="button" className={block.level === 3 ? controlOn : control} onClick={() => onChange({ ...block, level: 3 })}>
            Subheading
          </button>
        </div>
        <textarea
          value={block.text}
          rows={2}
          onChange={(event) => onChange({ ...block, text: event.target.value })}
          className={`${field} ${block.level === 2 ? "t-h2" : "t-h3"} resize-y`}
          aria-label="Heading"
        />
      </div>
    );
  }
  if (block.type === "quote") {
    return (
      <div className="flex max-w-[40rem] flex-col gap-3 border-l border-ink pl-5">
        <textarea
          value={block.text}
          rows={3}
          onChange={(event) => onChange({ ...block, text: event.target.value })}
          className={`${field} t-h3 resize-y`}
          aria-label="Quote"
        />
        <input
          value={block.attribution ?? ""}
          onChange={(event) => onChange({ ...block, attribution: event.target.value })}
          placeholder="Attribution"
          className={`${field} t-small text-ink-3`}
          aria-label="Attribution"
        />
      </div>
    );
  }
  if (block.type === "metrics") {
    return (
      <div className="flex flex-col gap-3">
        {block.items.map((item, itemIndex) => (
          <div key={itemIndex} className="grid grid-cols-1 gap-2 sm:grid-cols-[8rem_1fr_auto]">
            <input
              value={item.number}
              onChange={(event) =>
                onChange({
                  ...block,
                  items: block.items.map((entry, entryIndex) =>
                    entryIndex === itemIndex ? { ...entry, number: event.target.value } : entry,
                  ),
                })
              }
              className={`${field} t-h3`}
              aria-label="Metric number"
            />
            <input
              value={item.label}
              onChange={(event) =>
                onChange({
                  ...block,
                  items: block.items.map((entry, entryIndex) =>
                    entryIndex === itemIndex ? { ...entry, label: event.target.value } : entry,
                  ),
                })
              }
              className={`${field} t-body`}
              aria-label="Metric label"
            />
            <button
              type="button"
              className={control}
              disabled={block.items.length === 1}
              onClick={() => onChange({ ...block, items: block.items.filter((_, entryIndex) => entryIndex !== itemIndex) })}
            >
              Remove
            </button>
          </div>
        ))}
        <button
          type="button"
          className={`${control} self-start`}
          onClick={() => onChange({ ...block, items: [...block.items, { number: "", label: "" }] })}
        >
          Add metric
        </button>
      </div>
    );
  }
  if (block.type === "image") {
    return (
      <ImageFields
        image={block.image}
        label={block.label ?? ""}
        caption={block.caption ?? ""}
        onImage={(image) => onChange({ ...block, image })}
        onLabel={(label) => onChange({ ...block, label })}
        onCaption={(caption) => onChange({ ...block, caption })}
        upload={upload}
      />
    );
  }
  if (block.type === "columns") {
    return (
      <div className="flex flex-col gap-4">
        <input
          value={block.label ?? ""}
          onChange={(event) => onChange({ ...block, label: event.target.value || undefined })}
          placeholder="Label"
          className={`${field} t-label`}
          aria-label="Column group label"
        />
        {block.items.map((item, itemIndex) => (
          <div key={`${item.image.src}-${itemIndex}`} className="flex flex-col gap-2">
            <ImagePreview image={item.image} />
            <input
              value={item.caption ?? ""}
              onChange={(event) =>
                onChange({
                  ...block,
                  items: block.items.map((entry, entryIndex) =>
                    entryIndex === itemIndex
                      ? { ...entry, caption: event.target.value || undefined }
                      : entry,
                  ),
                })
              }
              placeholder="Caption"
              className={`${field} t-small`}
              aria-label="Screen caption"
            />
          </div>
        ))}
      </div>
    );
  }
  if (block.type === "quotes") {
    return (
      <div className="flex flex-col gap-3">
        {block.items.map((item, itemIndex) => (
          <textarea
            key={itemIndex}
            value={item}
            rows={3}
            onChange={(event) =>
              onChange({
                ...block,
                items: block.items.map((entry, entryIndex) =>
                  entryIndex === itemIndex ? event.target.value : entry,
                ),
              })
            }
            className={`${field} t-body resize-y`}
            aria-label={`Quote ${itemIndex + 1}`}
          />
        ))}
      </div>
    );
  }
  if (block.type === "grid") {
    return (
      <div className="flex flex-col gap-4">
        {block.images.map((image, imageIndex) => (
          <div key={`${image.src}-${imageIndex}`} className="flex flex-col gap-2 border-t border-line pt-3">
            <ImagePreview image={image} />
            <textarea
              value={image.alt}
              rows={2}
              onChange={(event) =>
                onChange({
                  ...block,
                  images: block.images.map((entry, entryIndex) =>
                    entryIndex === imageIndex ? { ...entry, alt: event.target.value } : entry,
                  ),
                })
              }
              className={`${field} t-small resize-y`}
              aria-label="Image description"
            />
            <button
              type="button"
              className={`${control} self-start`}
              onClick={() => onChange({ ...block, images: block.images.filter((_, entryIndex) => entryIndex !== imageIndex) })}
            >
              Remove image
            </button>
          </div>
        ))}
        <FileButton
          label="Add image"
          onFile={async (file) => {
            const image = await upload(file);
            if (image) onChange({ ...block, images: [...block.images, image] });
          }}
        />
      </div>
    );
  }
  if (block.type === "meta") {
    return (
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {block.items.map((item, itemIndex) => (
          <label key={itemIndex} className="flex flex-col gap-2">
            <input
              value={item.label}
              onChange={(event) =>
                onChange({
                  ...block,
                  items: block.items.map((entry, entryIndex) =>
                    entryIndex === itemIndex ? { ...entry, label: event.target.value } : entry,
                  ),
                })
              }
              className={`${field} t-label`}
              aria-label="Detail label"
            />
            <textarea
              value={item.value}
              rows={2}
              onChange={(event) =>
                onChange({
                  ...block,
                  items: block.items.map((entry, entryIndex) =>
                    entryIndex === itemIndex ? { ...entry, value: event.target.value } : entry,
                  ),
                })
              }
              className={`${field} t-body resize-y`}
              aria-label="Detail value"
            />
          </label>
        ))}
      </div>
    );
  }
  if (block.type === "list") {
    return (
      <div className="flex max-w-[40rem] flex-col gap-2">
        {block.items.map((item, itemIndex) => (
          <textarea
            key={itemIndex}
            value={item}
            rows={2}
            onChange={(event) =>
              onChange({
                ...block,
                items: block.items.map((entry, entryIndex) => (entryIndex === itemIndex ? event.target.value : entry)),
              })
            }
            className={`${field} t-body resize-y text-ink-2`}
            aria-label={`List item ${itemIndex + 1}`}
          />
        ))}
      </div>
    );
  }
  if (block.type === "tiles") {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {block.items.map((item, itemIndex) => (
          <label key={itemIndex} className="flex flex-col gap-2">
            <ImagePreview image={item.image} />
            <input
              value={item.label}
              onChange={(event) =>
                onChange({
                  ...block,
                  items: block.items.map((entry, entryIndex) =>
                    entryIndex === itemIndex ? { ...entry, label: event.target.value } : entry,
                  ),
                })
              }
              className={`${field} t-label`}
              aria-label="Tile label"
            />
          </label>
        ))}
      </div>
    );
  }
  return (
    <div className="flex max-w-[40rem] flex-col gap-3">
      <input
        value={block.title}
        onChange={(event) => onChange({ ...block, title: event.target.value })}
        className={`${field} t-body`}
        aria-label="Video title"
      />
      <input
        value={block.vimeoId}
        onChange={(event) => onChange({ ...block, vimeoId: event.target.value })}
        className={`${field} t-small`}
        aria-label="Vimeo id"
      />
    </div>
  );
}

function ImageFields({
  image,
  label,
  caption,
  onImage,
  onLabel,
  onCaption,
  upload,
}: {
  image: StudyImage;
  label: string;
  caption: string;
  onImage: (image: StudyImage) => void;
  onLabel: (label: string) => void;
  onCaption: (caption: string) => void;
  upload: (file: File) => Promise<StudyImage | null>;
}) {
  return (
    <div className="flex flex-col gap-3">
      <ImagePreview image={image} />
      <FileButton
        label={image.src ? "Replace image" : "Add image"}
        onFile={async (file) => {
          const next = await upload(file);
          if (next) onImage({ ...next, alt: image.alt });
        }}
      />
      <textarea
        value={image.alt}
        rows={2}
        onChange={(event) => onImage({ ...image, alt: event.target.value })}
        className={`${field} t-small resize-y`}
        aria-label="Image description"
      />
      <input
        value={label}
        onChange={(event) => onLabel(event.target.value)}
        placeholder="Label"
        className={`${field} t-label`}
        aria-label="Image label"
      />
      <input
        value={caption}
        onChange={(event) => onCaption(event.target.value)}
        placeholder="Caption"
        className={`${field} t-small`}
        aria-label="Caption"
      />
    </div>
  );
}

function ImagePreview({ image }: { image: StudyImage }) {
  if (!image.src) {
    return <p className="t-small text-ink-3">No image yet.</p>;
  }
  return (
    // The editor previews the file already stored for the study. next/image is used on the public page.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={image.src}
      alt={image.alt}
      className="max-h-64 w-auto max-w-full rounded-[4px] border border-line bg-placeholder object-contain"
    />
  );
}

function FileButton({ label, onFile }: { label: string; onFile: (file: File) => void }) {
  return (
    <label className={`${control} self-start`}>
      {label}
      <input
        type="file"
        accept="image/png,image/jpeg,image/gif,image/webp"
        className="sr-only"
        onChange={(event) => {
          const file = event.target.files?.[0];
          event.target.value = "";
          if (file) onFile(file);
        }}
      />
    </label>
  );
}
