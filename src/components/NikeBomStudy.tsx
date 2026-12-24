"use client";

import type { ReactNode } from "react";
import type { StudyImage, StudySection } from "@/lib/case-studies";
import {
  LabelRow,
  Rule,
  StudyFrame,
  StudyHeader,
  StudyMeta,
  ZoomImage,
  useStudyLightbox,
} from "./StudyChrome";

const IMG = "/images/product-design/nike-bill-of-materials";

const SECTIONS: StudySection[] = [
  { id: "overview", label: "Overview" },
  { id: "hypothesis", label: "Hypothesis" },
  { id: "challenge", label: "Challenge" },
  { id: "research", label: "Research" },
  { id: "ideation", label: "Ideation" },
  { id: "outcomes-and-learnings", label: "Outcomes & Learnings" },
];

function shot(file: string, width: number, height: number, alt: string): StudyImage {
  return { src: `${IMG}/${file}`, width, height, alt };
}

const HERO = shot(
  "01.webp",
  1600,
  900,
  "Desktop monitor showing a jacket tech pack, sample-status tabs, and comments from developers about ordering materials.",
);
const SYNTHESIS = shot(
  "02.webp",
  2400,
  1345,
  "Research synthesis board of apparel BOM challenges, users, pains, and expectations, with a written list of key takeaways.",
);
const PERSONA = shot(
  "03.webp",
  1920,
  1080,
  "Persona card for Annie, an apparel product developer in Singapore, with what is working and what is not working.",
);
const JOURNEY = shot(
  "04.webp",
  2400,
  1400,
  "Flowchart titled Product development workflow, user journey analysis, mapping the apparel BOM process.",
);

const LIGHTBOX = [HERO, SYNTHESIS, PERSONA, JOURNEY];

const SEGMENTS = [
  "Basketball (BB) - 2",
  "Global Football (GFB) - 2",
  "Tennis - 1",
  "Golf - 1",
  "Jordan Brand - 1",
  "M/W/Kids - 3",
];

export function NikeBomHeader({ breadcrumb }: { breadcrumb: ReactNode }) {
  return (
    <StudyHeader
      breadcrumb={breadcrumb}
      title="Nike Apparel Bill of Materials"
      tags={["Case Study"]}
      lede="A case-study focused on the apparel side of physical product development."
    />
  );
}

export function NikeBomStudy() {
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
          { label: "TEAM", value: "1 Designer, 1 PM" },
          { label: "TOOLS", value: "Figma, Miro, Zoom" },
        ]}
      />

      <section id="overview" className="scroll-mt-0 py-16 md:py-24">
        <Rule />
        <div className="pt-6">
          <LabelRow label="Overview">
            <p className="t-h3">
              At Nike, physical product developers face the challenge of balancing top-tier material quality with strict cost targets.
            </p>
            <p className="t-lead text-ink-2">
              Leveraging my expertise in UX and product design, I played a key role in designing a tool that would modernize workflows and drive efficiency.
            </p>
          </LabelRow>
        </div>
      </section>

      <section id="hypothesis" className="scroll-mt-0 pb-16 md:pb-24">
        <Rule />
        <div className="pt-6">
          <LabelRow label="Hypothesis">
            <p className="t-body text-ink-2">
              By learning more about the E2E process of apparel product development, we could transform the product development workflow with a connected, automated, and intuitive experience that enables quick, smart decision making to create world class products for consumers.
            </p>
            <p className="t-body text-ink-2">The DevHub solution made for FW can be form-fitted to address AP’s needs.</p>
          </LabelRow>
        </div>
      </section>

      <section id="challenge" className="scroll-mt-0 pb-16 md:pb-24">
        <Rule />
        <div className="pt-6">
          <LabelRow label="Challenge">
            <ul className="t-lead list-disc pl-6 text-ink-2">
              <li>Developers had to balance top-tier material quality against strict cost targets</li>
              <li>The workflow in PPS (Product Process System) was disconnected and manual</li>
              <li>slower decisions and less efficient product development</li>
            </ul>
          </LabelRow>
        </div>
      </section>

      <section id="research" className="scroll-mt-0 py-16 md:py-24">
        <Rule />
        <div className="flex flex-col gap-6 pt-6">
          <p className="t-label text-ink-3">Research</p>
          <div className="max-w-[46rem]">
            <p className="t-h3">Understanding the User</p>
            <p className="t-body mt-4 text-ink-2">
              Over a 2-week timeframe, we facilitated 10 1-hour user sessions with AP Product Developers across multiple segment and dimensions in the Asia PCCs to get a better understanding of PPS (Product Process system) and how they’re utilizing the platform.
            </p>
            <p className="t-body mt-4 text-ink-2">10 PDs across multiple dimensions/segments:</p>
            <ul className="t-body mt-2 list-none text-ink-2">
              {SEGMENTS.map((item) => (
                <li key={item}>· {item}</li>
              ))}
            </ul>
          </div>
          <ZoomImage image={SYNTHESIS} onOpen={() => open(SYNTHESIS)} />
          <ZoomImage image={PERSONA} onOpen={() => open(PERSONA)} />
          <ZoomImage image={JOURNEY} onOpen={() => open(JOURNEY)} />
        </div>
      </section>

      <section id="ideation" className="scroll-mt-0 py-16 md:py-24">
        <Rule />
        <div className="flex flex-col gap-6 pt-6">
          <p className="t-label text-ink-3">Ideation</p>
          <p className="t-body max-w-[46rem] text-ink-2">
            Through ideation and validation, we were able to define the design requirements, which we then periodically validated with the core user group using various concepts.
          </p>
        </div>
      </section>

      <section id="outcomes-and-learnings" className="scroll-mt-0 py-16 md:py-24">
        <Rule />
        <p className="t-label mt-6 text-ink-3">Outcomes & Learnings</p>
      </section>
    </StudyFrame>
  );
}
