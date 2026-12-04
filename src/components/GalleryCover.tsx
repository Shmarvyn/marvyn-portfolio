import Image from "next/image";
import Link from "next/link";
import type { GalleryProject } from "@/lib/content";

export function GalleryCover({
  project,
  priority = false,
}: {
  project: GalleryProject;
  priority?: boolean;
}) {
  const { cover } = project;
  return (
    <article className="group relative flex flex-col gap-4">
      <div className="overflow-hidden rounded-[4px] border border-line bg-placeholder">
        <Image
          src={cover.src}
          alt={cover.alt}
          width={cover.width}
          height={cover.height}
          quality={90}
          preload={priority}
          sizes="(min-width: 1440px) 620px, (min-width: 768px) calc(50vw - 100px), calc(100vw - 40px)"
          className="aspect-[16/9] w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
        />
      </div>
      <div className="flex items-baseline justify-between gap-6">
        <h2 className="t-h3">
          <Link
            href={`/graphic-design/${project.slug}`}
            className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-[2px] transition-[background-size] duration-300 ease-out after:absolute after:inset-0 after:content-[''] group-hover:bg-[length:100%_1px] group-focus-within:bg-[length:100%_1px]"
          >
            {project.title}
          </Link>
        </h2>
        <p className="t-label shrink-0 text-ink-3">{project.year}</p>
      </div>
      {project.description && (
        <p className="t-small -mt-2 text-ink-3">{project.description}</p>
      )}
    </article>
  );
}
