import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ButtonLink } from "@/components/Button";
import { Label, Placeholder, Stat, Tag } from "@/components/ui";
import {
  APPROACH_STEPS,
  KEY_FEATURES,
  PROJECTS,
  getCaseStudyDetail,
  getNextProject,
  getProject,
} from "@/lib/content";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return {
    title: project?.title ?? "Case study",
    description: project?.description,
    robots: { index: false, follow: false },
  };
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="page-x flex flex-col gap-6">
      <hr className="border-0 border-t border-line" />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-x-[var(--gutter)]">
        <Label className="md:col-span-3">{label}</Label>
        <div className="flex flex-col gap-5 md:col-span-7">{children}</div>
      </div>
    </section>
  );
}

export default async function CaseStudyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const detail = getCaseStudyDetail(project);
  const next = getNextProject(project.slug);
  const meta = [
    { label: "Role", value: project.role },
    { label: "Timeline", value: project.timeline },
    { label: "Team", value: detail.team },
    { label: "Tools", value: detail.tools },
  ];

  return (
    <article className="flex flex-col gap-16 md:gap-28">
      <header className="page-x flex flex-col gap-8 pt-[calc(var(--nav-h)+40px)] md:gap-12 md:pt-[calc(var(--nav-h)+64px)]">
        <nav aria-label="Breadcrumb" className="t-small text-ink-2">
          <Link href="/product-design" className="underline-offset-4 hover:underline">
            ← Product Design
          </Link>
          <span aria-hidden> / </span>
          <span aria-current="page">{project.title}</span>
        </nav>
        <h1 className="t-h1">{project.title}</h1>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-x-[var(--gutter)]">
          <div className="flex flex-col gap-3 md:col-span-3">
            <Label>Scope</Label>
            <ul className="flex flex-wrap gap-2">
              {detail.scope.map((s) => (
                <li key={s}>
                  <Tag>{s}</Tag>
                </li>
              ))}
            </ul>
          </div>
          <p className="t-body text-ink-2 md:t-lead md:col-span-6 md:col-start-7">
            {project.description}
          </p>
        </div>
      </header>

      <div className="page-x">
        <Placeholder
          label="Case study hero · product shot or mockup"
          className="aspect-[4/3] w-full md:aspect-[1280/640]"
        />
      </div>

      <section aria-label="Project details" className="page-x">
        <dl className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-x-[var(--gutter)]">
          {meta.map((item) => (
            <div key={item.label} className="flex flex-col gap-2 border-t border-ink pt-4">
              <dt className="t-label text-ink-3">{item.label}</dt>
              <dd className="t-body font-medium">{item.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="impact-title" className="bg-subtle py-14 md:py-24">
        <div className="page-x flex flex-col gap-8 md:gap-12">
          <h2 id="impact-title" className="t-label text-ink-3">
            Impact metrics
          </h2>
          <div className="grid grid-cols-1 gap-x-4 gap-y-8 sm:grid-cols-2 md:grid-cols-4 md:gap-x-[var(--gutter)]">
            {detail.metrics.map((metric) => (
              <Stat key={metric.label} {...metric} />
            ))}
          </div>
        </div>
      </section>

      <Block label="Overview">
        <p className="t-h3">{detail.overviewLead}</p>
        <p className="t-body text-ink-2">{detail.overviewBody}</p>
      </Block>

      <Block label="The challenge">
        <p className="t-h3">{detail.challengeLead}</p>
        <p className="t-body text-ink-2">{detail.challengeIntro}</p>
        <ul className="flex flex-col gap-3">
          {detail.challengePoints.map((point) => (
            <li key={point} className="t-body flex gap-3 text-ink-2">
              <span aria-hidden>•</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </Block>

      <div className="page-x">
        <Placeholder
          label="Current-state or problem visual"
          className="aspect-[4/3] w-full md:aspect-[1280/640]"
        />
      </div>

      <section aria-labelledby="approach-title" className="bg-subtle py-14 md:py-24">
        <div className="page-x flex flex-col gap-10 md:gap-14">
          <div className="flex flex-col gap-3">
            <p className="t-label text-ink-3">Approach</p>
            <h2 id="approach-title" className="t-h2">
              How I got there
            </h2>
          </div>
          <ol className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-4 md:gap-x-[var(--gutter)]">
            {APPROACH_STEPS.map((step, i) => (
              <li key={step.title} className="flex flex-col gap-3">
                <Placeholder label="Process artifact" className="aspect-[4/3] w-full" />
                <p className="t-label mt-2 text-ink-3">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="t-h3">{step.title}</h3>
                <p className="t-small text-ink-2">{step.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="solution-title" className="page-x flex flex-col gap-12 md:gap-20">
        <div className="flex flex-col gap-3">
          <p className="t-label text-ink-3">Solution</p>
          <h2 id="solution-title" className="t-h2">
            Key design decisions
          </h2>
        </div>
        {KEY_FEATURES.map((feature, i) => {
          const mirrored = i % 2 === 1;
          return (
            <div
              key={feature.title}
              className="grid grid-cols-1 items-center gap-6 md:grid-cols-12 md:gap-x-[var(--gutter)]"
            >
              <Placeholder
                label={`Feature screen ${i + 1}`}
                className={`aspect-[4/3] w-full md:col-span-7 md:aspect-[737/520] ${
                  mirrored ? "md:order-3 md:col-start-6" : "md:order-1"
                }`}
              />
              <div
                className={`flex flex-col gap-3 md:col-span-4 ${
                  mirrored ? "md:order-1 md:col-start-1" : "md:order-3 md:col-start-9"
                }`}
              >
                <p className="t-label text-ink-3">Feature {String(i + 1).padStart(2, "0")}</p>
                <h3 className="t-h2">{feature.title}</h3>
                <p className="t-body text-ink-2">{feature.body}</p>
              </div>
            </div>
          );
        })}
      </section>

      <Block label="Outcomes & learnings">
        <p className="t-body text-ink-2">{detail.outcomes}</p>
        <div>
          <ButtonLink href="/product-design" variant="secondary">
            Back to Product Design →
          </ButtonLink>
        </div>
      </Block>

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
          <Placeholder
            label="Next project cover"
            className="aspect-[4/3] w-full transition-colors duration-200 group-hover:bg-sunken md:col-span-5 md:col-start-8"
          />
        </div>
      </section>
    </article>
  );
}
