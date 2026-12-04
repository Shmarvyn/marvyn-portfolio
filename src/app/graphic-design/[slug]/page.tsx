import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Label } from "@/components/ui";
import {
  GALLERY_PROJECTS,
  getAdjacentGalleryProjects,
  getGalleryProject,
} from "@/lib/content";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return GALLERY_PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getGalleryProject(slug);
  if (!project) return { title: "Graphic Design" };
  const description = [project.description, project.year].filter(Boolean).join(" · ");
  return {
    title: project.title,
    description,
    openGraph: {
      title: project.title,
      description,
      images: [{ url: project.cover.src, width: project.cover.width, height: project.cover.height }],
    },
  };
}

function AdjacentLink({
  direction,
  project,
}: {
  direction: "Previous" | "Next";
  project: { slug: string; title: string; year: string };
}) {
  const next = direction === "Next";
  return (
    <Link
      href={`/graphic-design/${project.slug}`}
      className={`group flex flex-col gap-3 border-t border-ink pt-4 ${next ? "md:items-end md:text-right" : ""}`}
    >
      <span className="t-label text-ink-3">
        {next ? "Next project →" : "← Previous project"}
      </span>
      <span className="t-h3 underline-offset-4 group-hover:underline">{project.title}</span>
      <span className="t-label text-ink-3">{project.year}</span>
    </Link>
  );
}

export default async function GraphicDesignProjectPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const project = getGalleryProject(slug);
  if (!project) notFound();

  const { previous, next } = getAdjacentGalleryProjects(slug);

  return (
    <article className="flex flex-col gap-12 pb-24 md:gap-20 md:pb-40">
      <header className="page-x flex flex-col gap-8 pt-[calc(var(--nav-h)+40px)] md:gap-12 md:pt-[calc(var(--nav-h)+64px)]">
        <nav aria-label="Breadcrumb" className="t-small text-ink-2">
          <Link href="/graphic-design" className="underline-offset-4 hover:underline">
            ← Graphic Design
          </Link>
          <span aria-hidden> / </span>
          <span aria-current="page">{project.title}</span>
        </nav>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-x-[var(--gutter)]">
          <Label className="md:col-span-3">{project.year}</Label>
          <div className="flex flex-col gap-6 md:col-span-9 md:gap-10">
            <h1 className="t-h1">{project.title}</h1>
            {project.description && (
              <p className="t-body text-ink-2 md:t-lead md:max-w-[60%]">{project.description}</p>
            )}
          </div>
        </div>
      </header>

      <ul aria-label={`${project.title} images`} className="page-x flex flex-col gap-4 md:gap-6">
        {project.images.map((image, index) => (
          <li key={image.src} className="flex justify-center">
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              priority={index === 0}
              sizes="(min-width: 1200px) 1080px, 100vw"
              style={{ maxWidth: `min(100%, calc(82svh * ${image.width / image.height}))` }}
              className="h-auto w-full rounded-[4px] border border-line bg-placeholder"
            />
          </li>
        ))}
      </ul>

      <nav
        aria-label="More graphic design projects"
        className="page-x grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-x-[var(--gutter)]"
      >
        <AdjacentLink direction="Previous" project={previous} />
        <AdjacentLink direction="Next" project={next} />
      </nav>
    </article>
  );
}
