import type { Metadata } from "next";
import { GalleryCover } from "@/components/GalleryCover";
import { IndexHeader } from "@/components/IndexHeader";
import { GALLERY_PROJECTS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Graphic Design",
  description:
    "Logos, branding systems, and print-ready assets for local businesses and freelance clients.",
};

export default function GraphicDesignPage() {
  return (
    <>
      <IndexHeader
        tight
        label={`Graphic design · ${String(GALLERY_PROJECTS.length).padStart(2, "0")}`}
        title="Branding and visual work."
        sub="Logos, branding systems, and print-ready assets for local businesses and freelance clients."
      />
      <section aria-label="Graphic design projects" className="page-x pb-24 md:pb-40">
        <ul className="grid grid-cols-1 gap-x-[var(--gutter)] gap-y-12 md:grid-cols-2 md:gap-y-16">
          {GALLERY_PROJECTS.map((project, index) => (
            <li key={project.slug}>
              <GalleryCover project={project} priority={index < 2} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
