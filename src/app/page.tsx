import { Hero } from "@/components/Hero";
import { Label, Stat } from "@/components/ui";
import { STATS } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <Hero />

      <section
        aria-label="Introduction"
        className="flex flex-col gap-10 pb-16 pt-[72px] md:gap-24 md:pb-[120px] md:pt-44"
      >
        <div className="page-x flex flex-col gap-4 md:gap-6">
          <hr className="border-0 border-t border-ink" />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-x-[var(--gutter)]">
            <Label className="md:col-span-3">01 — How I help</Label>
            <h2 className="t-h2 md:col-span-9">
              I design products and systems that are intuitive and easy to use, driving
              usability that aligns with business goals.
            </h2>
          </div>
        </div>

        <div className="page-x flex flex-col gap-4 md:gap-6">
          <hr className="border-0 border-t border-line" />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-x-[var(--gutter)]">
            <Label className="md:col-span-3">02 — How I do it</Label>
            <p className="t-body text-ink-2 md:t-lead md:col-span-5">
              I help by mapping user pain points, tightening up user flows, and building clear,
              scalable designs that reduce cognitive load and speed up decision-making.
            </p>
          </div>
        </div>

        <div className="page-x">
          <h2 className="sr-only">By the numbers</h2>
          <div className="grid grid-cols-1 gap-7 md:grid-cols-12 md:gap-x-[var(--gutter)]">
            {STATS.map((stat, i) => (
              <Stat
                key={stat.label}
                {...stat}
                className={`md:col-span-3 ${i === 0 ? "md:col-start-4" : ""}`}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
