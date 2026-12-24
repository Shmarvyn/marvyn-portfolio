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

const IMG = "/images/product-design/nike-color-hub";

const SECTIONS: StudySection[] = [
  { id: "impact-metrics", label: "Impact Metrics" },
  { id: "overview", label: "Overview" },
  { id: "challenge", label: "Challenge" },
  { id: "approach", label: "Approach" },
  { id: "discovery", label: "Discovery" },
  { id: "ideation", label: "Ideation" },
  { id: "solution", label: "Solution" },
  { id: "outcomes-and-learnings", label: "Outcomes & Learnings" },
];

function shot(file: string, width: number, height: number, alt: string): StudyImage {
  return { src: `${IMG}/${file}`, width, height, alt };
}

const HERO = shot("cover.webp", 1600, 900, "Desktop monitor showing the Nike Color Library grid of named color swatches.");
const CHALLENGE = shot(
  "challenge.webp",
  1200,
  789,
  "A designer standing at a table of physical color swatches in front of a wall of hanging color books.",
);
const PERSONA = shot(
  "persona.webp",
  1168,
  657,
  "Persona board for Sam, a Color Designer, with motivation, responsibilities, and what is not working.",
);
const JOURNEY = shot(
  "journey.webp",
  1168,
  657,
  "Sam’s journey from selecting colors to palette through reviewing them with functional and global material teams.",
);
const IDEATION = shot(
  "04.webp",
  1836,
  653,
  "Miro board of early Color Hub screen concepts, with collaborator avatars pinned to clusters of frames.",
);

const GRID = shot("06.webp", 928, 676, "Nike Color Library grid view with display settings open.");
const LIST = shot("05.webp", 928, 676, "Nike Color Library list view with status, season, and material achievability.");
const SEARCH = shot("07.webp", 928, 676, "Nike Color Library advanced search menu open over the grid.");
const IMAGE_SEARCH = shot("08.webp", 929, 676, "Nike Color Library image color search.");
const PALETTES = shot("09.webp", 928, 676, "Nike Color Library palettes filter.");
const PROPERTIES = shot("10.webp", 325, 675, "Nike Color Library color properties filter.");
const ACHIEVABILITY = shot("11.webp", 326, 675, "Nike Color Library achievability filter.");
const SORT = shot("12.webp", 326, 675, "Nike Color Library categories sort.");
const MODAL = shot("13.webp", 928, 676, "Nike Color Library color detail card.");
const DETAILS = shot("14.webp", 928, 676, "Nike Color Library color detail page.");
const EXPORT = shot("15.webp", 561, 743, "Nike Color Library export modal.");
const SNACK = shot("16.webp", 1031, 749, "Nike Color Library export confirmation over the library.");
const LIBRARY = shot("18.webp", 928, 676, "Nike Color Library with the palettes side shelf open.");
const CREATE = shot("17.webp", 928, 676, "Create New Palette dialog in Nike Color Library.");

const LIGHTBOX = [
  HERO,
  CHALLENGE,
  PERSONA,
  JOURNEY,
  IDEATION,
  GRID,
  LIST,
  SEARCH,
  IMAGE_SEARCH,
  PALETTES,
  PROPERTIES,
  ACHIEVABILITY,
  SORT,
  MODAL,
  DETAILS,
  EXPORT,
  SNACK,
  LIBRARY,
  CREATE,
];

const STEPS = [
  { n: "01", title: "Discovery", detail: "Interviews + Shadowing, User persona + journey map." },
  { n: "02", title: "Ideation", detail: "IA, flows, wires" },
  { n: "03", title: "Design", detail: "Hi-fi + prototype" },
  { n: "04", title: "Evaluate", detail: "Usability + iterate" },
];

const FOCUS = [
  {
    title: "01  Access",
    detail: "Search, filter, grid/list, details, and image-based color find. So existing colors are discoverable.",
  },
  {
    title: "02  Utilize",
    detail: "Export chips, ASE, and CSV so palettes move into design tools and workflows without retyping.",
  },
  {
    title: "03  Manage",
    detail: "Create/edit colors and publish palettes so the seasonal story is shared from one source of truth.",
  },
];

function Screen({
  image,
  caption,
  muted,
  onOpen,
  narrow = false,
}: {
  image: StudyImage;
  caption: string;
  muted?: string;
  onOpen: () => void;
  narrow?: boolean;
}) {
  return (
    <figure className={`flex flex-col items-center gap-4 ${narrow ? "w-full md:w-[157px]" : "min-w-0 flex-1"}`}>
      <ZoomImage
        image={image}
        onOpen={onOpen}
        sizes={narrow ? "157px" : "(min-width: 768px) 560px, calc(100vw - 40px)"}
        className="h-auto w-full rounded-[8px] border border-line bg-placeholder object-contain"
      />
      <figcaption className="t-body text-center">
        {caption}
        {muted ? <span className="text-ink-3"> {muted}</span> : null}
      </figcaption>
    </figure>
  );
}

export function NikeColorHubHeader({ breadcrumb }: { breadcrumb: ReactNode }) {
  return (
    <StudyHeader
      breadcrumb={breadcrumb}
      title="Nike ColorHub"
      tags={["Enterprise", "Web app", "Internal tool"]}
      lede="The Nike ColorHUB is an intuitive color library experience integrated into the Digital Creation Ecosystem that enables designers and developers to access, find, use, and manage Nike Colors and Nike Color Palettes."
    />
  );
}

export function NikeColorHubStudy() {
  const { open, lightbox } = useStudyLightbox(LIGHTBOX);

  return (
    <StudyFrame sections={SECTIONS} lightbox={lightbox}>
      <div className="pb-16 md:pb-24">
        <ZoomImage image={HERO} onOpen={() => open(HERO)} priority className="h-auto w-full border border-line bg-placeholder object-cover" />
      </div>

      <StudyMeta
        items={[
          { label: "ROLE", value: "Senior Product Designer" },
          { label: "TIMELINE", value: "2 Years (2022-2024)" },
          { label: "TEAM", value: "2 designers · 1 PM · 7 engineers" },
          { label: "TOOLS", value: "Figma, Miro, Zoom" },
        ]}
      />

      <section id="impact-metrics" className="scroll-mt-0 bg-subtle px-5 py-16 md:px-10 md:py-24">
        <p className="t-label text-ink-3">Impact Metrics</p>
        <div className="mt-10 grid gap-8 md:mt-12 md:grid-cols-2 md:gap-6">
          <div className="flex flex-col gap-4 border-t border-ink pt-4">
            <img
              src={`${IMG}/metric-adoption.svg`}
              alt=""
              width={32}
              height={32}
              className="h-8 w-8 object-contain"
            />
            <p className="t-h2">5x Adoption Increase</p>
            <p className="t-body text-ink-2">
              Started with Color Designers then adopted by FW/App design and development teams
            </p>
          </div>
          <div className="flex flex-col gap-4 border-t border-ink pt-4">
            <img
              src={`${IMG}/metric-efficiency.svg`}
              alt=""
              width={32}
              height={32}
              className="h-8 w-8 object-contain"
            />
            <p className="t-h2">72% Efficiency Increase</p>
            <p className="t-body text-ink-2">4.5 → 0.9 on a 0–5 scale, 5 being most effort in finding a color</p>
          </div>
        </div>
      </section>

      <section id="overview" className="scroll-mt-0 py-16 md:py-24">
        <Rule />
        <div className="pt-6">
          <LabelRow label="Overview">
            <p className="t-h3">
              The Nike ColorHUB is an intuitive color library experience integrated into the Digital Creation Ecosystem that enables designers and developers to access, find, use, and manage Nike Colors and Nike Color Palettes.
            </p>
            <p className="t-lead text-ink-2">
              It centralizes color swatches in a digital space and bridges the connection between physical counterparts.
            </p>
          </LabelRow>
        </div>
      </section>

      <section id="challenge" className="scroll-mt-0 pb-8 md:pb-12">
        <Rule />
        <div className="pt-6">
          <LabelRow label="Challenge">
            <p className="t-h3">Accurate color was hard to find and harder to trust.</p>
            <p className="t-body text-ink-2">
              The scarcity of reliable, usable color data sources, and skepticism towards digital color reproduction, has necessitated reliance on physical tools.
            </p>
            <p className="t-body text-ink-2">What that looked like day to day:</p>
            <ul className="t-body list-none text-ink-2">
              <li>• Too many statuses for a single color</li>
              <li>• Digital swatches (e.g. Miro) often didn’t match physical counterparts</li>
              <li>• Physical books were hard to navigate; existing Nike colors hard to find</li>
              <li>• Long ordering cycles made material achievability slow to assess</li>
            </ul>
          </LabelRow>
        </div>
      </section>

      <div className="pb-16 md:pb-28">
        <ZoomImage image={CHALLENGE} onOpen={() => open(CHALLENGE)} />
      </div>

      <section id="approach" className="scroll-mt-0 py-16 md:py-24">
        <Rule />
        <p className="t-label mt-6 text-ink-3">Approach</p>
        <h2 className="t-h2 mt-6">How I got there</h2>
        <ApproachSteps steps={STEPS} />
      </section>

      <section id="discovery" className="scroll-mt-0 py-16 md:py-24">
        <Rule />
        <div className="flex flex-col gap-6 pt-6">
          <p className="t-label text-ink-3">Discovery</p>
          <div className="max-w-[46rem]">
            <p className="t-h3">10 User interviews and job shadows were conducted.</p>
            <p className="t-body mt-2 text-ink-2">
              User persona and a journey map were created from the findings and were used to drive design decisions.
            </p>
          </div>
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
          <ZoomImage image={IDEATION} onOpen={() => open(IDEATION)} />
        </div>
      </section>

      <section id="solution" className="scroll-mt-0 py-16 md:py-28">
        <Rule />
        <p className="t-label mt-6 text-ink-3">Solution</p>
        <h2 className="t-h2 mt-10">Focus Areas</h2>
        <div className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
          {FOCUS.map((item) => (
            <article key={item.title} className="flex flex-col gap-3">
              <h3 className="t-h3">{item.title}</h3>
              <p className="t-body text-ink-2">{item.detail}</p>
            </article>
          ))}
        </div>

        <h2 className="t-h2 mt-16 md:mt-24">A one-stop shop for color</h2>

        <div className="mt-12 flex flex-col gap-10">
          <h3 className="t-h3">Access / List & Grid View</h3>
          <div className="flex flex-col gap-10 md:flex-row md:gap-[72px]">
            <Screen image={GRID} caption="Grid View" muted="Color Library" onOpen={() => open(GRID)} />
            <Screen image={LIST} caption="List View" muted="Color Library" onOpen={() => open(LIST)} />
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-10">
          <h3 className="t-h3">Access / Search</h3>
          <div className="flex flex-col gap-10 md:flex-row md:gap-[72px]">
            <Screen image={SEARCH} caption="Advanced Search Color Library" onOpen={() => open(SEARCH)} />
            <Screen image={IMAGE_SEARCH} caption="Image Analysis Image Color Search" onOpen={() => open(IMAGE_SEARCH)} />
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-10">
          <h3 className="t-h3">Access / Filter & Sort</h3>
          <div className="flex flex-col items-stretch gap-8 md:flex-row md:items-end md:gap-6">
            <Screen image={PALETTES} caption="Palettes Filter Color Library" onOpen={() => open(PALETTES)} />
            <Screen image={PROPERTIES} caption="Color Properties Filter" onOpen={() => open(PROPERTIES)} narrow />
            <Screen image={ACHIEVABILITY} caption="Achievability Filter" onOpen={() => open(ACHIEVABILITY)} narrow />
            <Screen image={SORT} caption="Categories Sort" onOpen={() => open(SORT)} narrow />
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-10">
          <h3 className="t-h3">Access / Filter & Sort</h3>
          <div className="flex flex-col gap-10 md:flex-row md:gap-10">
            <Screen image={MODAL} caption="Advanced Search Color Library" onOpen={() => open(MODAL)} />
            <Screen image={DETAILS} caption="Advanced Search Color Library" onOpen={() => open(DETAILS)} />
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-10">
          <h3 className="t-h3">Access / Filter & Sort</h3>
          <div className="flex flex-col gap-10 md:flex-row md:items-start md:gap-10">
            <Screen image={EXPORT} caption="Advanced Search Color Library" onOpen={() => open(EXPORT)} />
            <Screen image={SNACK} caption="Advanced Search Color Library" onOpen={() => open(SNACK)} />
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-10">
          <h3 className="t-h3">Access / Filter & Sort</h3>
          <div className="flex flex-col gap-10 md:flex-row md:gap-10">
            <Screen image={LIBRARY} caption="Advanced Search Color Library" onOpen={() => open(LIBRARY)} />
            <Screen image={CREATE} caption="Advanced Search Color Library" onOpen={() => open(CREATE)} />
          </div>
        </div>
      </section>

      <section id="outcomes-and-learnings" className="scroll-mt-0 py-16 md:py-24">
        <Rule />
        <p className="t-label mt-6 text-ink-3">Outcomes & Learnings</p>
        <h2 className="t-h2 mt-8">User Testimonials</h2>
        <ul className="mt-8 grid gap-6 md:grid-cols-2">
          <li>
            <blockquote className="h-full rounded-[4px] border border-line bg-subtle p-6">
              <p className="t-h3">“Centralized, easily browsable color info is a BIG DEAL. Downloading palettes is ANOTHER BIG DEAL.”</p>
              <footer className="t-body mt-4 text-ink-2">— Apparel Designer</footer>
            </blockquote>
          </li>
          <li>
            <blockquote className="h-full rounded-[4px] border border-line bg-subtle p-6">
              <p className="t-h3">“ColorHUB is revolutionary… a game changer for how multiple teams share out color palette information.”</p>
              <footer className="t-body mt-4 text-ink-2">— Sr. Design Director, Color Palette</footer>
            </blockquote>
          </li>
        </ul>

        <h2 className="t-h2 mt-16">Reflections</h2>
        <div className="mt-8 flex max-w-[40rem] flex-col gap-10">
          <div className="flex flex-col gap-6">
            <p className="t-label text-ink-3">USER FEEDBACK</p>
            <p className="t-body text-ink-2">Balancing detailed feedback with maintaining a seamless user experience.</p>
          </div>
          <div className="flex flex-col gap-6">
            <p className="t-label text-ink-3">COLLABORATION</p>
            <p className="t-body text-ink-2">
              Regular work sessions with product and engineering teams were crucial in ensuring every step of the design process was technically feasible while aligning with both user and business needs.
            </p>
          </div>
        </div>
      </section>
    </StudyFrame>
  );
}
