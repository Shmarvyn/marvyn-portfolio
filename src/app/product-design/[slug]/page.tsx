import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { CaseStudyBlocks } from "@/components/CaseStudyView";
import { NikeDevHubHeader, NikeDevHubStudy } from "@/components/NikeDevHubStudy";
import { SESSION_COOKIE, isValidSession } from "@/lib/auth";
import { getCaseStudy } from "@/lib/case-studies";
import { caseStudySections } from "@/lib/case-study-types";
import { PROJECTS, getNextProject, getProject } from "@/lib/content";

type Params = { slug: string };

export const dynamic = "force-dynamic";

export function generateStaticParams(): Params[] {
  return PROJECTS.map((project) => ({ slug: project.slug }));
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
  const unlocked = await isValidSession((await cookies()).get(SESSION_COOKIE)?.value);
  const nikeHub = project.slug === "nike-development-hub";
  const hasNav = nikeHub || caseStudySections(study.blocks).sections.length > 0;
  const breadcrumb = (
    <nav aria-label="Breadcrumb" className="t-small text-ink-2">
      <Link href="/product-design" className="underline-offset-4 hover:underline">
        ← Product Design
      </Link>
      <span aria-hidden> / </span>
      <span aria-current="page">{nikeHub ? "Nike Development Hub" : project.title}</span>
    </nav>
  );
  const editLink = unlocked ? (
    <Link
      href={`/product-design/${project.slug}/edit`}
      className="t-label shrink-0 text-ink-2 underline-offset-4 hover:text-ink hover:underline"
    >
      Edit
    </Link>
  ) : null;

  return (
    <article className="flex flex-col gap-14 pb-24 md:gap-20 md:pb-40">
      {nikeHub ? (
        <NikeDevHubHeader
          breadcrumb={
            <div className="flex items-baseline justify-between gap-4">
              {breadcrumb}
              {editLink}
            </div>
          }
        />
      ) : (
        <header className="page-x pt-[calc(var(--nav-h)+40px)] md:pt-[calc(var(--nav-h)+64px)]">
          <div className={`${hasNav ? "study-column" : "w-full max-w-[1200px]"} flex flex-col gap-8 md:gap-10`}>
            <div className="flex items-baseline justify-between gap-4">
              {breadcrumb}
              {editLink}
            </div>
            <h1 className="t-h1 whitespace-pre-line">{study.title}</h1>
            {study.lede ? (
              <p className="t-body max-w-[40rem] whitespace-pre-line text-ink-2 md:t-lead">{study.lede}</p>
            ) : null}
          </div>
        </header>
      )}

      {nikeHub ? <NikeDevHubStudy /> : <CaseStudyBlocks blocks={study.blocks} />}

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
