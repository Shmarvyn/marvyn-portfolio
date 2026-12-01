import Link from "next/link";
import type { Project } from "@/lib/content";
import { Placeholder } from "./ui";

export function ProjectCard({
  project,
  size,
}: {
  project: Project;
  size: "large" | "small";
}) {
  return (
    <article className="group relative flex flex-col gap-[18px]">
      <Placeholder
        label="Project cover"
        className={`w-full transition-colors duration-200 group-hover:bg-sunken ${
          size === "large"
            ? "aspect-[4/3] md:aspect-[736/480]"
            : "aspect-[4/3] md:aspect-[519/650]"
        }`}
      />
      <p className="t-label text-ink-3">{project.tags}</p>
      <h3 className="t-h3">
        <Link
          href={`/product-design/${project.slug}`}
          className="after:absolute after:inset-0 after:content-['']"
        >
          {project.title}
        </Link>
        <span
          aria-hidden
          className="ml-2 inline-block -translate-x-1 opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
        >
          →
        </span>
      </h3>
      <p className="t-body text-ink-2">{project.description}</p>
      <p className="t-small text-ink-3">{project.meta}</p>
    </article>
  );
}
