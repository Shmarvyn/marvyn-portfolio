import type { Metadata } from "next";
import { ButtonLink } from "@/components/Button";
import { Label, Placeholder, Stat, Tag } from "@/components/ui";
import {
  CAPABILITIES,
  EDUCATION,
  EXPERIENCE,
  SITE,
  STATS,
  TOOLS,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "About Me",
  description:
    "Product designer with 8+ years of design experience across agency, freelance, and in-house teams.",
};

export default function AboutPage() {
  return (
    <>
      <section
        aria-labelledby="about-title"
        className="page-x pb-16 pt-[calc(var(--nav-h)+40px)] md:pb-28 md:pt-[calc(var(--nav-h)+80px)]"
      >
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-x-[var(--gutter)]">
          <Placeholder
            label="Portrait · 4:5"
            className="aspect-[4/5] w-full md:col-span-4"
          />
          <div className="flex flex-col gap-6 md:col-span-7 md:col-start-6 md:gap-8">
            <Label>About me</Label>
            <h1 id="about-title" className="t-h1">
              Hello, I’m Marvyn.
            </h1>
            <p className="t-lead">
              I’m a product designer with over 8+ years of design experience. I’ve worked across
              agency, freelance, and in-house teams, which has helped me develop a balance of
              product thinking and visual craft, along with the ability to adapt quickly and bring
              clarity to complex problems.
            </p>
            <p className="t-body text-ink-2">
              I’ve spent the last few years at Nike owning end-to-end design for internal tools
              used across the organization. My work spans improving day-to-day workflows and
              shaping more scalable systems, partnering closely with product and engineering to
              turn complex processes into experiences that feel intuitive, efficient, and
              thoughtfully designed.
            </p>
            <div className="flex flex-col gap-3 md:flex-row">
              <ButtonLink href={`mailto:${SITE.email}`}>Get in touch</ButtonLink>
              <ButtonLink
                href={SITE.resume}
                variant="secondary"
                download="MGA_Resume_2026.pdf"
                target="_blank"
                rel="noopener"
              >
                Download résumé
                <span className="sr-only"> (PDF)</span>
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="numbers-title" className="bg-subtle py-14 md:py-20">
        <div className="page-x grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-x-[var(--gutter)]">
          <h2 id="numbers-title" className="t-label self-start text-ink-3 md:col-span-3">
            By the numbers
          </h2>
          {STATS.map((stat) => (
            <Stat key={stat.label} {...stat} className="md:col-span-3" />
          ))}
        </div>
      </section>

      <section aria-labelledby="experience-title" className="page-x py-16 md:py-32">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-x-[var(--gutter)]">
          <h2 id="experience-title" className="t-label text-ink-3 md:col-span-3">
            Experience
          </h2>
        </div>
        <ol className="mt-8 md:mt-10">
          {EXPERIENCE.map((job) => (
            <li
              key={`${job.company}-${job.dates}`}
              className="grid grid-cols-1 gap-3 border-t border-line py-8 md:grid-cols-12 md:gap-x-[var(--gutter)] md:py-10"
            >
              <p className="t-small text-ink-3 md:col-span-3 md:pt-3">{job.dates}</p>
              <div className="flex flex-col gap-3 md:col-span-7 md:gap-4">
                <h3 className="t-h2">{job.company}</h3>
                <p className="t-small text-ink-2">{job.role}</p>
                <p className="t-body text-ink-2 md:max-w-[620px]">{job.summary}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section aria-label="Education and skills" className="bg-subtle py-14 md:py-24">
        <div className="page-x grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-x-[var(--gutter)]">
          <div className="flex flex-col gap-6 md:col-span-4">
            <h2 className="t-label text-ink-3">Education</h2>
            <ul className="flex flex-col gap-6">
              {EDUCATION.map((e) => (
                <li key={e.school} className="flex flex-col gap-1">
                  <p className="t-h3 !text-[20px] !leading-[26px] md:!text-[22px] md:!leading-[28px]">
                    {e.school}
                  </p>
                  <p className="t-small text-ink-2">{e.detail}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-10 md:col-span-7 md:col-start-6">
            <div className="flex flex-col gap-4">
              <h2 className="t-label text-ink-3">Tools</h2>
              <ul className="flex flex-wrap gap-2">
                {TOOLS.map((t) => (
                  <li key={t}>
                    <Tag>{t}</Tag>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col gap-4">
              <h2 className="t-label text-ink-3">Capabilities</h2>
              <ul className="flex flex-wrap gap-2">
                {CAPABILITIES.map((t) => (
                  <li key={t}>
                    <Tag>{t}</Tag>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
