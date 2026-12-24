"use client";

import type { ReactNode } from "react";
import type { StudyImage, StudySection } from "@/lib/case-studies";
import {
  ApproachSteps,
  LabelRow,
  Rule,
  StudyFrame,
  StudyHeader,
  StudyMeta,
  ZoomImage,
  useStudyLightbox,
} from "./StudyChrome";

const IMG = "/images/product-design/orange-tours";

const SECTIONS: StudySection[] = [
  { id: "impact-metrics", label: "Impact Metrics" },
  { id: "overview", label: "Overview" },
  { id: "challenge", label: "Challenge" },
  { id: "goals-and-constraints", label: "Goals & Constraints" },
  { id: "design-process", label: "Design Process" },
  { id: "information-architecture", label: "Information Architecture" },
  { id: "lo-fi-designs", label: "Lo-fi Designs" },
  { id: "visual-direction", label: "Visual Direction" },
  { id: "hi-fi-designs", label: "Hi-fi Designs" },
  { id: "outcomes-and-learnings", label: "Outcomes & Learnings" },
];

function shot(file: string, width: number, height: number, alt: string): StudyImage {
  return { src: `${IMG}/${file}`, width, height, alt };
}

const HERO = shot(
  "cover.webp",
  1600,
  900,
  "Desktop monitor showing the Orange Tours homepage: a raft in whitewater and the headline River adventures in Oregon and Idaho.",
);
const OLD_ORANGE = shot("02.webp", 554, 2400, "Full-page screenshot of the previous Orange Tours website.");
const OLD_BRIGGS = shot("03.webp", 747, 2400, "Full-page screenshot of the Briggs Rogue River Trips website.");
const OLD_COWBOYS = shot("04.webp", 1019, 2400, "Full-page screenshot of the White Water Cowboys website.");
const SITEMAP = shot(
  "05.webp",
  2400,
  978,
  "Site map for Orange Tours, branching from destinations and experiences into river, activity, and brand pages.",
);
const LOFI_HOME = shot("06.webp", 905, 2400, "Low-fidelity wireframe of the Orange Tours home page.");
const LOFI_FIND = shot("07.webp", 1440, 1583, "Low-fidelity wireframe of Find Your Trip.");
const LOFI_DEST = shot("08.webp", 1440, 2360, "Low-fidelity wireframe of a destination page.");
const LOFI_TRIP = shot("09.webp", 1440, 1370, "Low-fidelity wireframe of a trip detail page.");
const VISUAL_A = shot("10.webp", 640, 500, "Orange Tours visual direction option.");
const VISUAL_B = shot("11.webp", 644, 500, "Orange Tours visual direction option, second foundation.");
const HIFI_HOME = shot("12.webp", 427, 2400, "High-fidelity Orange Tours home page.");
const HIFI_FIND = shot("13.webp", 1440, 2313, "High-fidelity Find Your Trip page.");
const HIFI_DEST = shot("14.webp", 665, 2400, "High-fidelity destination page.");
const HIFI_TRIP = shot("15.webp", 503, 2400, "High-fidelity trip detail page.");

const LIGHTBOX = [
  HERO,
  OLD_ORANGE,
  OLD_BRIGGS,
  OLD_COWBOYS,
  SITEMAP,
  LOFI_HOME,
  LOFI_FIND,
  LOFI_DEST,
  LOFI_TRIP,
  VISUAL_A,
  VISUAL_B,
  HIFI_HOME,
  HIFI_FIND,
  HIFI_DEST,
  HIFI_TRIP,
];

const STEPS = [
  {
    n: "01",
    title: "Map the site",
    detail:
      "Built a combined site map with destination hubs, experience hubs, brand stories, and shared planning resources: one inventory, two entry points.",
  },
  {
    n: "02",
    title: "Wireframe critical paths",
    detail:
      "Explored layout and CTA hierarchy for Home, Find Your Trip, Destination, and Trip Detail before committing to visual polish.",
  },
  {
    n: "03",
    title: "Design & refine hi-fi",
    detail: "Applied a bold outdoor visual system, then refined responsive breakpoints and handoff specs for production.",
  },
];

function PageShot({
  image,
  title,
  detail,
  onOpen,
}: {
  image: StudyImage;
  title: string;
  detail: string;
  onOpen: () => void;
}) {
  return (
    <figure className="flex min-w-0 flex-1 flex-col gap-6">
      <figcaption className="text-center text-[22px] leading-8 tracking-[-0.01em] text-ink-2">
        <strong className="font-bold">{title}</strong>
        {detail}
      </figcaption>
      <ZoomImage image={image} onOpen={onOpen} sizes="(min-width: 768px) 560px, calc(100vw - 40px)" />
    </figure>
  );
}

export function OrangeToursHeader({ breadcrumb }: { breadcrumb: ReactNode }) {
  return (
    <StudyHeader
      breadcrumb={breadcrumb}
      title="Orange Tours"
      tags={["Website Refresh", "Brand Identity", "Optimization", "SEO"]}
      lede={
        <>
          <p>A website that helps adventurers find their perfect getaway.</p>
          <p className="mt-4">
            Three heritage river brands needed one digital front door. I designed the information architecture, wireframed the booking paths, and crafted high-fidelity pages that make booking a river trip feel clear, whether you start by river or by activity.
          </p>
        </>
      }
    />
  );
}

export function OrangeToursStudy() {
  const { open, lightbox } = useStudyLightbox(LIGHTBOX);

  return (
    <StudyFrame sections={SECTIONS} lightbox={lightbox}>
      <div className="pb-16 md:pb-24">
        <ZoomImage image={HERO} onOpen={() => open(HERO)} priority className="h-auto w-full border border-line bg-placeholder object-cover" />
      </div>

      <StudyMeta
        items={[
          { label: "ROLE", value: "Senior Product Designer" },
          { label: "TIMELINE", value: "2 months" },
          {
            label: "RESPONSIBILITIES",
            value: "Heuristic Evaluation\nSite Map\nBrand Identy\nDesigns",
          },
          { label: "TOOLS", value: "Figma, Miro, Zoom" },
        ]}
      />

      <section id="impact-metrics" className="scroll-mt-0 bg-subtle px-5 py-16 md:px-10 md:py-24">
        <p className="t-label text-ink-3">Impact Metrics</p>
        <div className="mt-10 grid gap-8 md:mt-12 md:grid-cols-3 md:gap-6">
          <div className="flex flex-col gap-4 border-t border-ink pt-4">
            <p className="t-h2">2 Paths</p>
            <p className="t-body text-ink-2">Browse by destination or by experience</p>
          </div>
          <div className="flex flex-col gap-4 border-t border-ink pt-4">
            <p className="t-h2">1 Catalog</p>
            <p className="t-body text-ink-2">Shared between 3 brands</p>
          </div>
          <div className="flex flex-col gap-4 border-t border-ink pt-4">
            <p className="t-h2">18% Increase</p>
            <p className="t-body text-ink-2">In bookings within first month</p>
          </div>
        </div>
      </section>

      <section id="overview" className="scroll-mt-0 py-16 md:py-24">
        <Rule />
        <div className="pt-6">
          <LabelRow label="Overview">
            <p className="t-h3">Visitors bounced between brands, duplicated content, and competing calls to action.</p>
            <p className="t-lead text-ink-2">
              Orange Torpedo Trips, Briggs Rogue River Trips, and Whitewater Cowboys each had decades of trust on the water, but separate websites that made the full offering hard to see.
            </p>
            <p className="t-lead text-ink-2">
              I owned the web design track end to end: mapping a combined site structure, wireframing the critical discovery and inquiry flows, and delivering high-fidelity designs that preserve each brand’s identity inside one coherent experience.
            </p>
          </LabelRow>
        </div>
      </section>

      <section id="challenge" className="scroll-mt-0 pb-16 md:pb-24">
        <Rule />
        <div className="flex flex-col gap-10 pt-6">
          <LabelRow label="Challenge">
            <p className="t-h3">
              The problem wasn’t a lack of trips. It was a lack of a mental model. Guests didn’t know whether to search by river, by activity, or by the outfitter name they already trusted.
            </p>
            <ul className="t-lead list-disc pl-6 text-ink-2">
              <li>Three brand sites with overlapping inventory and no shared navigation</li>
              <li>No clear answer to “where do I go?” vs “what do I want to do?”</li>
              <li>Weak hierarchy and competing CTAs on marketing pages</li>
              <li>Mobile treated as a scaled desktop layout, not a booking path</li>
            </ul>
          </LabelRow>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { label: "Orange Tours", image: OLD_ORANGE },
              { label: "Briggs Rogue River Trips", image: OLD_BRIGGS },
              { label: "White Water Cowboys", image: OLD_COWBOYS },
            ].map((item) => (
              <figure key={item.label} className="flex flex-col gap-6">
                <figcaption className="text-center text-[22px] font-bold leading-8 text-ink-2">{item.label}</figcaption>
                <ZoomImage image={item.image} onOpen={() => open(item.image)} sizes="(min-width: 768px) 360px, calc(100vw - 40px)" />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="goals-and-constraints" className="scroll-mt-0 py-16 md:py-24">
        <Rule />
        <div className="flex flex-col gap-10 pt-6">
          <p className="t-label text-ink-3">Goals & Constraints</p>
          <LabelRow label="Design Goals">
            <p className="t-body text-ink-2">
              Let guests browse by destination or experience without building two catalogs. Keep each heritage brand visible. Make “Find Your Trip” and inquiry the primary actions.
            </p>
          </LabelRow>
          <LabelRow label="Constraints">
            <ul className="t-body list-none text-ink-2">
              <li>Content lived across three businesses</li>
              <li>SEO equity mattered</li>
              <li>The site had to feel adventurous without looking reckless</li>
              <li>Families and first-timers needed trust signals.</li>
            </ul>
          </LabelRow>
        </div>
      </section>

      <section id="design-process" className="scroll-mt-0 py-16 md:py-24">
        <Rule />
        <p className="t-label mt-6 text-ink-3">Design Process</p>
        <h2 className="t-h2 mt-6">How I got there</h2>
        <ApproachSteps steps={STEPS} />
      </section>

      <section id="information-architecture" className="scroll-mt-0 py-16 md:py-24">
        <Rule />
        <div className="flex flex-col gap-10 pt-6">
          <p className="t-label text-ink-3">Information Architecture</p>
          <div className="max-w-[46rem]">
            <p className="t-h3">Mapping the Site</p>
            <p className="t-body mt-4 text-ink-2">
              The site map organizes the business around how guests actually decide:{" "}
              <strong className="font-bold text-ink">pick a river, or pick an activity.</strong> Both paths resolve to the same trip pages, so nothing is built twice. An “Our Brands” section protects legacy equity for returning customers.
            </p>
          </div>
          <LabelRow label="Where">
            <p className="t-body text-ink-2">Destinations hub → river pages → rafting, fishing, rentals & shuttles</p>
          </LabelRow>
          <LabelRow label="Who">
            <p className="t-body text-ink-2">Experiences hub → tours, fishing, rentals, shuttles, group & theme trips</p>
          </LabelRow>
          <LabelRow label="Who">
            <p className="t-body text-ink-2">Our Brands → Orange Torpedo, Briggs, Whitewater Cowboys, combined story</p>
          </LabelRow>
          <ZoomImage image={SITEMAP} onOpen={() => open(SITEMAP)} />
        </div>
      </section>

      <section id="lo-fi-designs" className="scroll-mt-0 py-16 md:py-24">
        <Rule />
        <div className="flex flex-col gap-10 pt-6">
          <p className="t-label text-ink-3">Lo-fi Designs</p>
          <div className="max-w-[46rem]">
            <p className="t-h3">Wireframes</p>
            <p className="t-body mt-4 text-ink-2">
              Low-fidelity frames locked content priority, scroll rhythm, and conversion moments before color and type entered the conversation. The goal: prove the IA works on the page.
            </p>
          </div>
          <div className="flex flex-col gap-10 md:flex-row">
            <PageShot image={LOFI_HOME} title="Home " detail="- hero, trip finder entry, brand snapshot" onOpen={() => open(LOFI_HOME)} />
            <PageShot image={LOFI_FIND} title="Find Your Trip " detail="- filters for river, activity, length" onOpen={() => open(LOFI_FIND)} />
          </div>
          <div className="flex flex-col gap-10 md:flex-row">
            <PageShot image={LOFI_DEST} title="Destination" detail=" - services available on one river" onOpen={() => open(LOFI_DEST)} />
            <PageShot image={LOFI_TRIP} title="Trip detail " detail="- itinerary, trust, primary CTA" onOpen={() => open(LOFI_TRIP)} />
          </div>
        </div>
      </section>

      <section id="visual-direction" className="scroll-mt-0 py-16 md:py-24">
        <Rule />
        <div className="flex flex-col gap-10 pt-6">
          <p className="t-label text-ink-3">Visual Direction</p>
          <p className="t-body max-w-[46rem] text-ink-2">
            I wanted the color and palette to be a refreshing take on the brand while also maintaining its legacy feel. After sharing a few different options, we settled on the following foundation.
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            <ZoomImage image={VISUAL_A} onOpen={() => open(VISUAL_A)} sizes="(min-width: 768px) 560px, calc(100vw - 40px)" />
            <ZoomImage image={VISUAL_B} onOpen={() => open(VISUAL_B)} sizes="(min-width: 768px) 560px, calc(100vw - 40px)" />
          </div>
        </div>
      </section>

      <section id="hi-fi-designs" className="scroll-mt-0 py-16 md:py-24">
        <Rule />
        <div className="flex flex-col gap-10 pt-6">
          <p className="t-label text-ink-3">Hi-fi Designs</p>
          <div className="max-w-[46rem]">
            <p className="t-h3">Final Screens</p>
            <p className="t-body mt-4 text-ink-2">
              Translate the wireframes into a polished marketing experience: editorial hero imagery, scannable trip cards, and a persistent path to inquire or book.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <h3 className="t-h3">Clearer IA</h3>
              <p className="t-body mt-2 text-ink-2">Dual browse paths without duplicate content or dead ends.</p>
            </div>
            <div>
              <h3 className="t-h3">Stronger hierarchy</h3>
              <p className="t-body mt-2 text-ink-2">One primary action per view; secondary links stay supporting.</p>
            </div>
            <div>
              <h3 className="t-h3">Conversion patterns</h3>
              <p className="t-body mt-2 text-ink-2">Trip finder, destination hubs, and detail pages share CTA logic.</p>
            </div>
          </div>
          <div className="flex flex-col gap-10 md:flex-row">
            <PageShot image={HIFI_HOME} title="Home " detail="- hero, trip finder entry, brand snapshot" onOpen={() => open(HIFI_HOME)} />
            <PageShot image={HIFI_FIND} title="Find Your Trip " detail="- filters for river, activity, length" onOpen={() => open(HIFI_FIND)} />
          </div>
          <div className="flex flex-col gap-10 md:flex-row">
            <PageShot image={HIFI_DEST} title="Destination" detail=" - services available on one river" onOpen={() => open(HIFI_DEST)} />
            <PageShot image={HIFI_TRIP} title="Trip detail " detail="- itinerary, trust, primary CTA" onOpen={() => open(HIFI_TRIP)} />
          </div>
        </div>
      </section>

      <section id="outcomes-and-learnings" className="scroll-mt-0 py-16 md:py-24">
        <Rule />
        <p className="t-label mt-6 text-ink-3">Outcomes</p>
        <h2 className="t-h2 mt-8">Results</h2>
        <ul className="mt-8 grid gap-6 md:grid-cols-2">
          {[
            "Lift in trip inquiry / booking rate",
            "Drop in bounce on destination pages",
            "Fewer “which brand do I book with?” support questions",
            "Client feedback or NPS after launch",
          ].map((item) => (
            <li key={item} className="rounded-[4px] border border-line bg-subtle p-6">
              <p className="t-h3">{item}</p>
            </li>
          ))}
        </ul>
        <h2 className="t-h2 mt-16">Reflections</h2>
        <div className="mt-8 flex max-w-[40rem] flex-col gap-6">
          <p className="t-label text-ink-3">IA OVER VISUAL DIRECTION</p>
          <p className="t-body text-ink-2">
            Merging brands on the web is an IA problem before it’s a visual one. Once the dual browse model clicked, every page pattern got simpler and the hi-fi work could focus on trust and energy instead of fighting structure.
          </p>
          <p className="t-body text-ink-2">
            Next, I’d pressure-test Find Your Trip with real guest interviews and tighten SEO landing templates for each river and activity pair.
          </p>
        </div>
      </section>
    </StudyFrame>
  );
}
