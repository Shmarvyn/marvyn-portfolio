import { ButtonLink } from "./Button";
import { HeroLayers } from "./HeroLayers";
import { SITE } from "@/lib/content";
import { GATED_PREFIX } from "@/lib/routes";

export function Hero() {
  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="relative flex min-h-svh w-full flex-col overflow-hidden bg-page"
      style={{ touchAction: "pan-y" }}
    >
      <HeroLayers />

      <div className="relative z-10 flex flex-1 flex-col justify-between gap-12 pb-8 pt-[calc(var(--nav-h)+24px)] md:pb-16 md:pt-[calc(var(--nav-h)+40px)]">
        <div className="grid-12">
          <p className="t-label col-span-4 text-ink-2 md:col-span-3">Product / UX / Web Designer</p>
          <dl className="t-small col-span-3 col-start-10 hidden flex-col gap-[6px] md:flex">
            <dt className="t-label text-ink-3">Currently</dt>
            <dd>Senior Web Designer, Oats Marketing</dd>
            <dt className="t-label text-ink-3">Previously</dt>
            <dd>Senior Digital Product Designer, Nike</dd>
          </dl>
        </div>

        <div className="flex flex-col gap-5 md:gap-14">
          <div className="page-x">
            <h1 id="hero-title" className="t-display">
              Hello,
              <br />
              I’m Marvyn.
            </h1>
          </div>

          <div className="grid-12">
            <div className="col-span-4 flex flex-col gap-5 md:col-span-5 md:col-start-8 md:gap-7">
              <p className="t-body text-ink-2 md:t-lead">
                I design intuitive products and scalable systems that align usability with
                business goals.
              </p>
              <div className="flex flex-col gap-3 md:flex-row">
                <ButtonLink href={GATED_PREFIX}>View Selected Work</ButtonLink>
                <ButtonLink href={`mailto:${SITE.email}`} variant="secondary">
                  Get in touch
                </ButtonLink>
              </div>
              <p className="t-small text-ink-3 md:hidden">
                Currently: Senior Web Designer, Oats Marketing
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
