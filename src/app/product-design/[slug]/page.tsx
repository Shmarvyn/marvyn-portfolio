import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseStudyBlocks } from "@/components/CaseStudyView";
import { NikeBomHeader, NikeBomStudy } from "@/components/NikeBomStudy";
import { NikeColorHubHeader, NikeColorHubStudy } from "@/components/NikeColorHubStudy";
import { NikeDevHubHeader, NikeDevHubStudy } from "@/components/NikeDevHubStudy";
import { OrangeToursHeader, OrangeToursStudy } from "@/components/OrangeToursStudy";
import { QualityChainHeader, QualityChainStudy } from "@/components/QualityChainStudy";
import { caseStudySections, getCaseStudy } from "@/lib/case-studies";
import { PUBLISHED_PROJECTS, getNextProject, getProject } from "@/lib/content";

type Params = { slug: string };

const DEDICATED = new Set([
  "nike-development-hub",
  "nike-color-hub",
  "nike-bill-of-materials",
  "orange-tours",
  "quality-chain-corp",
]);

export function generateStaticParams(): Params[] {
  return PUBLISHED_PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  const study = project ? getCaseStudy(project.slug) : undefined;
  const title = study?.title.replace(/\n/g, " ") ?? project?.title ?? "Case study";
  return {
    title,
    description: project?.description,
    robots: { index: false, follow: false },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  const study = project ? getCaseStudy(project.slug) : undefined;
  if (!project || !study) notFound();

  const next = getNextProject(project.slug);
  const dedicated = DEDICATED.has(project.slug);
  const hasNav = dedicated || caseStudySections(study.blocks).sections.length > 0;
  const breadcrumbTitle =
    project.slug === "nike-development-hub" ? "Nike Footwear Development" : study.title.replace(/\n/g, " ");
  const breadcrumb = (
    <nav aria-label="Breadcrumb" className="t-small text-ink-2">
      <Link href="/product-design" className="underline-offset-4 hover:underline">
        ← Product Design
      </Link>
      <span aria-hidden> / </span>
      <span aria-current="page">{breadcrumbTitle}</span>
    </nav>
  );

  return (
    <article className="flex flex-col gap-14 pb-24 md:gap-20 md:pb-40">
      {project.slug === "nike-development-hub" ? <NikeDevHubHeader breadcrumb={breadcrumb} /> : null}
      {project.slug === "nike-color-hub" ? <NikeColorHubHeader breadcrumb={breadcrumb} /> : null}
      {project.slug === "nike-bill-of-materials" ? <NikeBomHeader breadcrumb={breadcrumb} /> : null}
      {project.slug === "orange-tours" ? <OrangeToursHeader breadcrumb={breadcrumb} /> : null}
      {project.slug === "quality-chain-corp" ? <QualityChainHeader breadcrumb={breadcrumb} /> : null}
      {!dedicated ? (
        <header className="page-x pt-[calc(var(--nav-h)+40px)] md:pt-[calc(var(--nav-h)+64px)]">
          <div className={`${hasNav ? "study-column" : "w-full max-w-[1200px]"} flex flex-col gap-8 md:gap-10`}>
            {breadcrumb}
            <h1 className="t-h1 whitespace-pre-line">{study.title}</h1>
            {study.lede ? (
              <p className="t-body max-w-[40rem] whitespace-pre-line text-ink-2 md:t-lead">{study.lede}</p>
            ) : null}
          </div>
        </header>
      ) : null}

      {project.slug === "nike-development-hub" ? <NikeDevHubStudy /> : null}
      {project.slug === "nike-color-hub" ? <NikeColorHubStudy /> : null}
      {project.slug === "nike-bill-of-materials" ? <NikeBomStudy /> : null}
      {project.slug === "orange-tours" ? <OrangeToursStudy /> : null}
      {project.slug === "quality-chain-corp" ? <QualityChainStudy /> : null}
      {!dedicated ? <CaseStudyBlocks blocks={study.blocks} /> : null}

      <section aria-label="Next project" className="group relative bg-subtle py-14 md:py-24">
        <div className="page-x grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-x-[var(--gutter)]">
          <div className="flex flex-col gap-4 md:col-span-6">
            <p className="t-label text-ink-3">Next project</p>
            <h2 className="t-h2">
              <Link
                href={`/product-design/${next.slug}`}
                className="after:absolute after:inset-0 after:content-['']"
              >
                {next.title}
                <span
                  aria-hidden
                  className="ml-3 inline-block transition-transform duration-200 group-hover:translate-x-2"
                >
                  →
                </span>
              </Link>
            </h2>
          </div>
          <div className="overflow-hidden rounded-[4px] border border-line md:col-span-5 md:col-start-8">
            <Image
              src={next.cover.src}
              alt={next.cover.alt}
              width={next.cover.width}
              height={next.cover.height}
              quality={next.cover.animated ? undefined : 90}
              unoptimized={next.cover.animated}
              sizes="(min-width: 1440px) 520px, (min-width: 768px) 40vw, calc(100vw - 40px)"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
        </div>
      </section>
    </article>
  );
}
