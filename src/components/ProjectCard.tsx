import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/content";

export function ProjectCard({
  project,
  size,
}: {
  project: Project;
  size: "large" | "small";
}) {
  return (
    <article className="group relative flex flex-col gap-[18px]">
      <div className="overflow-hidden rounded-[4px] border border-line bg-placeholder">
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          width={project.cover.width}
          height={project.cover.height}
          quality={project.cover.animated ? undefined : 90}
          unoptimized={project.cover.animated}
          sizes={
            size === "large"
              ? "(min-width: 1440px) 736px, (min-width: 768px) 50vw, calc(100vw - 40px)"
              : "(min-width: 1440px) 520px, (min-width: 768px) 40vw, calc(100vw - 40px)"
          }
          className={`w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02] ${
            size === "large" ? "aspect-[4/3] md:aspect-[736/480]" : "aspect-[4/3] md:aspect-[519/650]"
          }`}
        />
      </div>
      <p className="t-label text-ink-3">{project.category}</p>
      <h3 className="t-h3">
        <Link
          href={`/product-design/${project.slug}`}
          className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-[2px] transition-[background-size] duration-300 ease-out after:absolute after:inset-0 after:content-[''] group-hover:bg-[length:100%_1px] group-focus-within:bg-[length:100%_1px]"
        >
          {project.title}
        </Link>
      </h3>
      <p className="t-body text-ink-2">{project.description}</p>
      {project.meta ? <p className="t-small text-ink-3">{project.meta}</p> : null}
    </article>
  );
}
