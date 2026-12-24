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

const IMG = "/images/product-design/quality-chain-corp";

const SECTIONS: StudySection[] = [
  { id: "overview", label: "Overview" },
  { id: "discovery-and-definition", label: "Discovery & Definition" },
  { id: "solution", label: "Solution" },
  { id: "design-handoff", label: "Design Handoff" },
  { id: "reflection", label: "Reflection" },
];

function shot(file: string, width: number, height: number, alt: string): StudyImage {
  return { src: `${IMG}/${file}`, width, height, alt };
}

const HERO = shot(
  "01.webp",
  1600,
  900,
  "Desktop monitor showing the Quality Chain Corp homepage, with a Chain Finder panel over a mountain photograph.",
);
const WORKSHOP = shot(
  "03.webp",
  2400,
  1349,
  "Workshop boards for Quality Chain: state of the union, brand vision, success and failure, and empathy maps for D2C and B2B.",
);
const OUTDATED = shot(
  "04.webp",
  2400,
  1349,
  "Annotated screenshot of the previous Quality Chain homepage, calling out dated navigation, weak hierarchy, and no clear call to action.",
);
const SITEMAP = shot(
  "05.webp",
  2400,
  1349,
  "Sitemap for Quality Chain, from the homepage into tire chains, cargo control, Easy Sox, about, and blog.",
);
const REVISED = shot(
  "06.webp",
  1940,
  2400,
  "Annotated revised Quality Chain homepage, with the Chain Finder, product galleries, and notes on navigation, contrast, and spacing.",
);

const LIGHTBOX = [HERO, WORKSHOP, OUTDATED, SITEMAP, REVISED];

export function QualityChainHeader({ breadcrumb }: { breadcrumb: ReactNode }) {
  return (
    <StudyHeader
      breadcrumb={breadcrumb}
      title="Quality Chain Corp."
      tags={["Website Refresh", "Optimization", "SEO"]}
      lede="In 2021, we were approached by QCC to give their website a more contemporary makeover. As the lead designer, I oversaw the process from the initial scope of work, to estimation, to design, and to delivery."
    />
  );
}

export function QualityChainStudy() {
  const { open, lightbox } = useStudyLightbox(LIGHTBOX);

  return (
    <StudyFrame sections={SECTIONS} lightbox={lightbox}>
      <div className="pb-16 md:pb-24">
        <ZoomImage image={HERO} onOpen={() => open(HERO)} priority className="h-auto w-full border border-line bg-placeholder object-cover" />
      </div>

      <StudyMeta
        items={[
          { label: "ROLE", value: "UX/UI Designer" },
          { label: "TIMELINE", value: "6 Weeks" },
          {
            label: "Responibilities",
            value: "Workshop\nHeuristic Evaluation\nCognitive Walkthrough\nSite Map\nPage Direction",
          },
          { label: "TOOLS", value: "Figma, Miro, Zoom" },
        ]}
      />

      <section id="overview" className="scroll-mt-0 py-16 md:py-24">
        <Rule />
        <div className="pt-6">
          <LabelRow label="Overview">
            <p className="t-lead text-ink-2">
              Quality Chain Corp. is a popular nation-wide manufacturer of tire chains. They are primarily B2B but offer direct-to-consumers as well. In 2021, we were approached by QCC to give their website a more contemporary makeover. As the lead designer, I oversaw the process from the initial scope of work, to estimation, to design, and to delivery.
            </p>
            <p className="t-lead text-ink-2">
              For this project, we used the double diamond approach with an aim to identify the goals of the brand and pain points for users.
            </p>
          </LabelRow>
        </div>
      </section>

      <section id="discovery-and-definition" className="scroll-mt-0 py-16 md:py-24">
        <Rule />
        <div className="flex flex-col gap-6 pt-6">
          <p className="t-label text-ink-3">Discovery & Definition</p>
          <p className="t-body max-w-[46rem]">
            To get a better understanding and direction for the objectives we needed to deliver, I led the following:
          </p>
          <ul className="t-body max-w-[46rem] list-disc pl-6 text-ink-2">
            <li>
              A <strong className="font-bold text-ink">collaborative workshop</strong> with the partner to determine their State of the Union, Brand Vision, perceived successes and failures, and understanding of target users
            </li>
            <li>
              <strong className="font-bold text-ink">Heuristic evaluation</strong> of their current website
            </li>
            <li>
              <strong className="font-bold text-ink">Cognitive walkthrough</strong> of their &quot;Find Your Chain&quot; tool
            </li>
          </ul>
          <ZoomImage image={WORKSHOP} onOpen={() => open(WORKSHOP)} />
          <ZoomImage image={OUTDATED} onOpen={() => open(OUTDATED)} />
          <p className="t-body">From these findings, the following objectives were defined:</p>
          <ul className="t-body list-none">
            <li>
              · <strong className="font-bold">Provide a lean visual direction</strong> via a homepage design to be applied across subsequent pages
            </li>
            <li>
              · <strong className="font-bold">Increase aesthetic quality of the UI</strong>, make site fluid and responsive, increase imagery flexibility
            </li>
            <li>
              · <strong className="font-bold">Improve usability</strong> of navigation & search
            </li>
            <li>
              · <strong className="font-bold">Optimize </strong>their catalog and chain finder tool
            </li>
          </ul>
          <p className="t-body max-w-[46rem]">
            Once I had a good understanding of the focus and intentions of the partner, we started on the designs for the site.
          </p>
        </div>
      </section>

      <section id="solution" className="scroll-mt-0 py-16 md:py-24">
        <Rule />
        <div className="flex flex-col gap-6 pt-6">
          <p className="t-label text-ink-3">Solution</p>
          <p className="t-h3">Sitemap</p>
          <p className="t-body max-w-[46rem]">
            Ultimately what I heard was that the partner wanted a modernized website that was cohesive and easy to navigate. First, I created a sitemap that would be most efficient for the user, while also touching on the goals of the brand.
          </p>
          <ZoomImage image={SITEMAP} onOpen={() => open(SITEMAP)} />
          <ZoomImage image={REVISED} onOpen={() => open(REVISED)} />
        </div>
      </section>

      <section id="design-handoff" className="scroll-mt-0 py-16 md:py-24">
        <Rule />
        <div className="flex flex-col gap-6 pt-6">
          <p className="t-label text-ink-3">Design Handoff</p>
          <p className="t-body max-w-[46rem]">
            Once the designs were finalized, I initiated a design handoff where we provided all the design materials to the development team. This is about an hour long meeting where we go over all the material and answer any questions. Part of my role while the product was being built was to provide creative consultation and ensure that the finished product stays true to the design.
          </p>
          <p className="t-body max-w-[46rem]">
            After the product has been built and delivered securely to the partner, we&apos;ll continue to monitor website performance, leaving the opportunity open for reiterations. Once a project is all done, we as a team will meet to reflect on the process and discuss what we could&apos;ve done better in efforts to streamline efficiency.
          </p>
        </div>
      </section>

      <section id="reflection" className="scroll-mt-0 py-16 md:py-24">
        <Rule />
        <div className="flex flex-col gap-6 pt-6">
          <p className="t-label text-ink-3">Reflections</p>
          <div className="t-body max-w-[40rem] text-ink-2">
            <p>
              This project was an overall success. The designs had received a first-round approval (there was an allotted two rounds for this project) and the clients were really happy about the outcome.
            </p>
            <p className="mt-6">What I learned:</p>
            <ul className="mt-2 list-disc pl-6">
              <li>
                How to <strong className="font-bold text-ink">navigate swirl</strong> in partner conversations by providing adequate research and being confident in presenting findings
              </li>
              <li>
                <strong className="font-bold text-ink">Approaching &quot;gap&quot; issues</strong> in design to dev delivery by through thoughtful and collaborative conversations
              </li>
            </ul>
          </div>
        </div>
      </section>
    </StudyFrame>
  );
}
