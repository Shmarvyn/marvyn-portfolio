"use client";

import Image from "next/image";
import { useState, type CSSProperties, type ReactNode } from "react";
import type { StudyImage, StudySection } from "@/lib/case-studies";
import { ImageLightbox } from "./ImageLightbox";
import { STUDY_NAV_WIDTH, StudyNav } from "./StudyNav";
import { Tag } from "./ui";

const IMG = "/images/product-design/nike-development-hub";

const SECTIONS: StudySection[] = [
  { id: "impact-metrics", label: "Impact Metrics" },
  { id: "overview", label: "Overview" },
  { id: "the-challenge", label: "Challenge" },
  { id: "approach", label: "Approach" },
  { id: "research", label: "Research and Synthesis" },
  { id: "solution", label: "Solution" },
  { id: "outcomes-and-learnings", label: "Outcomes & Learnings" },
];

const HERO: StudyImage = {
  src: `${IMG}/hero.webp`,
  width: 1920,
  height: 1281,
  alt: "Exploded view of a Nike shoe, with the sole, insole, laces, and other components laid out on a light background.",
};

const CONTEXT: StudyImage = {
  src: `${IMG}/context.webp`,
  width: 1920,
  height: 1080,
  alt: "Research collage of a Nike bill of materials, a shoe diagram, a spreadsheet, and notes about tracking files and sharing a narrative.",
};

const PERSONA: StudyImage = {
  src: `${IMG}/user-persona.webp`,
  width: 1264,
  height: 1062,
  alt: "Persona card for Jackson, a WHQ Footwear Tech Developer, with location, role, tools, collaborators, and what is working and not working.",
};

const JOURNEY: StudyImage = {
  src: `${IMG}/journey.webp`,
  width: 1440,
  height: 810,
  alt: "Taylor’s journey from viewing products through scenario planning and comparison, with pain points under each step.",
};

const SCREENS: StudyImage[] = [
  {
    src: `${IMG}/10.webp`,
    width: 1725,
    height: 963,
    alt: "Development Hub dashboard in list view, greeting Taylor, with product counts and assigned styles.",
  },
  {
    src: `${IMG}/09.webp`,
    width: 1725,
    height: 963,
    alt: "Development Hub dashboard in grid view, with assigned Vomero Premium product cards.",
  },
  {
    src: `${IMG}/11.webp`,
    width: 1725,
    height: 963,
    alt: "Product detail for Vomero Premium, with the cost breakdown table and performance risks.",
  },
  {
    src: `${IMG}/12.webp`,
    width: 1725,
    height: 963,
    alt: "Product detail cost breakdown with a material number selected for scenario planning.",
  },
  {
    src: `${IMG}/13.webp`,
    width: 1725,
    height: 963,
    alt: "Compare view of two Vomero Premium colorways, with cost and risk summaries.",
  },
  {
    src: `${IMG}/14.webp`,
    width: 1725,
    height: 971,
    alt: "Dark future-state product page for Vomero Premium, with a large shoe, performance risks, and a BOM breakdown.",
  },
  {
    src: `${IMG}/15.webp`,
    width: 1725,
    height: 971,
    alt: "Dark future-state detail of the same shoe, with the swoosh highlighted and a comment about a delayed material.",
  },
];

const LIGHTBOX = [HERO, CONTEXT, PERSONA, JOURNEY, ...SCREENS];

const META = [
  { label: "ROLE", value: "Senior Product Designer" },
  { label: "TIMELINE", value: "2 Years (2024–2025)" },
  { label: "TEAM", value: "1 Designer, 1 PM, 8 engineers" },
  { label: "TOOLS", value: "Figma, Miro, Cursor" },
];

const METRICS = [
  { number: "13,000+", label: "Enterprise users" },
  { number: "66%+", label: "NPS score increase" },
  { number: "8x", label: "Faster time spent" },
  { number: "Millions+", label: "Saved in costs" },
];

const STEPS = [
  { n: "01", title: "Research & Synthesis", detail: "Interviews + shadowing · Persona · User journey" },
  { n: "02", title: "Focus Areas", detail: "Business goals + User needs" },
  { n: "03", title: "Ideation", detail: "Wireframes · Information architecture · User flows" },
  { n: "04", title: "Validation", detail: "High-fidelity designs · Usability testing" },
];

const WIREFRAMES = [
  {
    n: "01",
    title: "Dashboard",
    detail: "Assigned work, status summary, filters, and product cards/list.",
    kind: "dashboard" as const,
  },
  {
    n: "02",
    title: "Product detail",
    detail: "Gates, material/labor views, and variance context for one style.",
    kind: "detail" as const,
  },
  {
    n: "03",
    title: "Scenario planning",
    detail: "Sandbox toggle, live totals, and exportable theoretical plans.",
    kind: "scenario" as const,
  },
  {
    n: "04",
    title: "Compare",
    detail: "Side-by-side seasons or scenarios to support a cost decision.",
    kind: "compare" as const,
  },
];

const FEATURES = [
  {
    title: "Assigned products in one view",
    body: "Assigned work, status summary, filters, and product cards/list.",
    image: SCREENS[0],
    imageFirst: true,
  },
  {
    title: "Custom view settings",
    body: "Placeholder: describe the problem this solved, the design decision, and the result.",
    image: SCREENS[1],
    imageFirst: false,
  },
  {
    title: "Product detail",
    body: "Gates, material/labor views, and variance context for one style.",
    image: SCREENS[2],
    imageFirst: true,
  },
  {
    title: "Scenario Planning",
    body: "Sandbox toggle, live totals, and exportable theoretical plans.",
    image: SCREENS[3],
    imageFirst: false,
  },
  {
    title: "Compare",
    body: "Side-by-side seasons or scenarios to support a cost decision.",
    image: SCREENS[4],
    imageFirst: true,
  },
];

const FUTURE = [
  {
    title: "Live Collaboration",
    body: "There’s an opportunity to have live editing and commenting. This would allow for better communication and decision logs.",
    image: SCREENS[5],
    imageFirst: false,
  },
  {
    title: "Leveraging the digital space",
    body: "Part of managing expectations was to have frequent syncs with product and engineering teams to discuss priorities and feasibility.",
    image: SCREENS[6],
    imageFirst: true,
  },
];

const OUTCOMES = [
  {
    lead: "A simple, scaleable, and seamless experience",
    rest: " that enables footwear developers to efficiently manage bill of materials data.",
  },
  {
    lead: "A robust capability to track, measure, and report",
    rest: " material usage to support Nike’s 2025 sustainability targets and material strategies.",
  },
  {
    lead: "More accurate and complete product data",
    rest: " fueling efficiencies end-to-end from innovation to Nike direct channels.",
  },
  {
    lead: "Unlock digital collaboration for teams",
    rest: ", allowing them to get the product right with fewer iterations, increasing speed to market.",
  },
];

const QUOTES = [
  "“I like the clean formatting & easy navigation”",
  "“This will be really helpful in scenario planning and sharing ideas”",
  "“I really like that all of my projects are in one place”",
];
const QUOTE_BY = "— WHQ Tech Dev";

const REFLECTIONS = [
  {
    label: "PLATFORM POTENTIAL",
    text: "Nike has been doing things a specific way for a very long time. Some of the processes are silo’d and some of the legacy tools are upwards of about 30+ years old. There are opportunities to not only update the working model for costing, but to also rethink and modernize the entire development space to allow physical product developers a space where they can do their entire job all in one place.",
  },
  {
    label: "SME ENGAGEMENT",
    text: "Engaging with subject matter experts is a delicate balance. While it's good to have user input during the design process, I've found that engaging with core users too frequently can hold back progress.",
  },
  {
    label: "STAKEHOLDER EXPECTATIONS",
    text: "When I came into this project, there had already been an effort to modernize the costing process. Once I joined there were timelines and expectations around design deliverables. Part of managing expectations was to have frequent syncs with product and engineering teams to discuss timelines and deliverables. This allowed for a collaborative and transparent working relationship.",
  },
];

function Rule() {
  return <div className="h-px w-full bg-line" />;
}

function LabelRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-6 md:grid-cols-[minmax(0,302px)_minmax(0,1fr)] md:gap-6">
      <p className="t-label text-ink-3">{label}</p>
      <div className="flex min-w-0 flex-col gap-6">{children}</div>
    </div>
  );
}

function ZoomImage({
  image,
  sizes,
  className,
  onOpen,
  priority = false,
}: {
  image: StudyImage;
  sizes: string;
  className?: string;
  onOpen: () => void;
  priority?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      aria-label={`Enlarge: ${image.alt}`}
      className="block w-full cursor-zoom-in text-left"
    >
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        quality={90}
        sizes={sizes}
        preload={priority}
        className={className ?? "h-auto w-full border border-line bg-placeholder object-contain"}
      />
    </button>
  );
}

function FeatureRow({
  title,
  body,
  image,
  imageFirst,
  onOpen,
}: {
  title: string;
  body: string;
  image: StudyImage;
  imageFirst: boolean;
  onOpen: () => void;
}) {
  const media = (
    <div className="flex h-[240px] items-center justify-center overflow-hidden border border-line bg-placeholder md:h-[412px] md:w-[min(100%,737px)] md:shrink-0">
      <ZoomImage
        image={image}
        sizes="(min-width: 768px) 737px, calc(100vw - 40px)"
        onOpen={onOpen}
        className="h-full w-full object-contain"
      />
    </div>
  );
  const copy = (
    <div className="flex min-w-0 flex-1 flex-col justify-center gap-4">
      <h3 className="t-h3">{title}</h3>
      <p className="t-body text-ink-2">{body}</p>
    </div>
  );
  return (
    <div
      className={`flex flex-col gap-6 md:flex-row md:items-center md:gap-6 ${
        imageFirst ? "" : "md:flex-row-reverse"
      }`}
    >
      {media}
      {copy}
    </div>
  );
}

function Chrome() {
  return (
    <div className="flex h-8 items-center justify-between border-b border-[#c7c7c7] px-3">
      <span className="flex items-center gap-2">
        {/* Native mark is 15×6; the wireframe chrome uses that size. */}
        <img src={`${IMG}/nike-mark.svg`} alt="" width={15} height={6} />
        <span className="text-[11px] font-medium text-[#111]">Development Hub</span>
      </span>
      <span className="flex items-center gap-1.5" aria-hidden>
        <span className="size-3 rounded-full bg-[#d1d1d1]" />
        <span className="size-3 rounded-full bg-[#d1d1d1]" />
        <span className="size-3.5 rounded-full bg-[#333]" />
      </span>
    </div>
  );
}

function WireScreen({ kind }: { kind: (typeof WIREFRAMES)[number]["kind"] }) {
  return (
    <div className="flex h-full min-h-[320px] flex-col overflow-hidden rounded-[7px] border border-[#c7c7c7] bg-white text-[#111] md:min-h-[365px]">
      <Chrome />
      <div className="flex flex-1 flex-col gap-3 p-3">
        {kind === "dashboard" ? <DashboardWire /> : null}
        {kind === "detail" ? <DetailWire /> : null}
        {kind === "scenario" ? <ScenarioWire /> : null}
        {kind === "compare" ? <CompareWire /> : null}
      </div>
    </div>
  );
}

function DashboardWire() {
  return (
    <>
      <p className="text-[18px] font-bold leading-none">Hello Taylor</p>
      <div className="flex gap-1.5">
        {[
          ["64", true],
          ["12", false],
          ["27", false],
          ["19", false],
          ["4", false],
        ].map(([n, on]) => (
          <div
            key={String(n)}
            className={`flex h-12 min-w-12 flex-col justify-center rounded-md px-2 ${
              on ? "bg-[#333] text-white" : "bg-[#f5f5f5]"
            }`}
          >
            <span className="text-[13px] font-bold leading-none">{n}</span>
            <span className={`mt-1 h-1 w-6 rounded-full ${on ? "bg-[#8c8c8c]" : "bg-[#d1d1d1]"}`} />
          </div>
        ))}
      </div>
      <div className="flex gap-1.5">
        {["Status", "Season", "Gate", "Geo"].map((label) => (
          <span key={label} className="rounded-full border border-[#e6e6e6] px-2 py-0.5 text-[10px] text-[#6b6b6b]">
            {label}
          </span>
        ))}
      </div>
      <div className="h-4 rounded bg-[#f5f5f5]" />
      {[0, 1, 2].map((row) => (
        <div key={row} className="flex items-center gap-3 rounded-md border border-[#f0f0f0] p-2">
          <span className="size-10 shrink-0 rounded bg-[#e6e6e6]" />
          <span className="flex flex-1 flex-col gap-1.5">
            <span className="h-2 w-2/3 rounded bg-[#333]" />
            <span className="h-1.5 w-1/3 rounded bg-[#d1d1d1]" />
            <span className="flex gap-1">
              <span className="h-1.5 w-8 rounded bg-[#e6e6e6]" />
              <span className="h-1.5 w-8 rounded bg-[#e6e6e6]" />
              <span className="h-1.5 w-8 rounded bg-[#e6e6e6]" />
            </span>
          </span>
        </div>
      ))}
    </>
  );
}

function DetailWire() {
  return (
    <>
      <span className="h-2 w-24 rounded bg-[#d1d1d1]" />
      <p className="text-[16px] font-bold leading-none">Vomero Premium</p>
      <p className="text-[10px] tracking-wide text-[#8c8c8c]">FTP BOM CBD IDD</p>
      <div className="mt-1 grid grid-cols-5 gap-2">
        {Array.from({ length: 40 }, (_, i) => (
          <span
            key={i}
            className={`h-1.5 rounded ${i % 5 === 1 ? "bg-[#333]" : "bg-[#e6e6e6]"}`}
          />
        ))}
      </div>
    </>
  );
}

function ScenarioWire() {
  return (
    <>
      <div className="flex items-center justify-between">
        <p className="text-[14px] font-medium">Sandbox mode</p>
        <span className="flex h-4 w-8 items-center rounded-full bg-[#333] px-0.5" aria-hidden>
          <span className="ml-auto size-3 rounded-full bg-white" />
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {["FOB", "Labor", "Delta"].map((label) => (
          <div key={label} className="rounded-md bg-[#f5f5f5] p-2">
            <p className="text-[10px] text-[#6b6b6b]">{label}</p>
            <span className="mt-2 block h-2 w-10 rounded bg-[#d1d1d1]" />
          </div>
        ))}
      </div>
      <p className="text-[11px] text-[#6b6b6b]">Edited lines</p>
      {[0, 1, 2, 3, 4].map((row) => (
        <div key={row} className="flex h-6 items-center rounded border border-[#eee] px-2">
          <span className="h-1.5 w-1/3 rounded bg-[#d1d1d1]" />
          <span className="ml-auto h-1.5 w-8 rounded bg-[#333]" />
        </div>
      ))}
      <span className="mt-1 h-6 w-20 rounded bg-[#333]" />
    </>
  );
}

function CompareWire() {
  return (
    <>
      <p className="text-[14px] font-medium">Compare versions</p>
      <div className="grid flex-1 grid-cols-2 gap-2">
        {["SS25 Baseline", "Scenario A"].map((label, index) => (
          <div
            key={label}
            className={`flex flex-col gap-2 rounded-md p-2 ${
              index === 1 ? "border border-[#333] bg-[#f5f5f5]" : "bg-[#f5f5f5]"
            }`}
          >
            <p className="text-[11px] font-semibold">{label}</p>
            <span className="h-12 w-16 rounded bg-[#d1d1d1]" />
            <span className="h-1.5 w-12 rounded bg-[#333]" />
            <span className="h-1.5 w-full rounded bg-[#e6e6e6]" />
            <span className="h-1.5 w-full rounded bg-[#d1d1d1]" />
            <span className="h-1.5 w-full rounded bg-[#e6e6e6]" />
            <span className="h-1.5 w-full rounded bg-[#d1d1d1]" />
            <span className="h-1.5 w-4/5 rounded bg-[#e6e6e6]" />
          </div>
        ))}
      </div>
    </>
  );
}

export function NikeDevHubStudy() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const open = (image: StudyImage) => {
    const index = LIGHTBOX.findIndex((item) => item.src === image.src);
    if (index >= 0) setOpenIndex(index);
  };

  return (
    <div
      style={{ "--study-nav": `${STUDY_NAV_WIDTH}px` } as CSSProperties}
      className="study-frame"
    >
      <StudyNav sections={SECTIONS} />
      <div className="flex w-full min-w-0 flex-col md:col-start-1 md:row-start-1">
        <div className="pb-16 md:pb-24">
          <ZoomImage
            image={HERO}
            sizes="(min-width: 1604px) 1200px, (min-width: 768px) calc(100vw - 2 * clamp(32px, 5.556vw, 80px) - 220px - clamp(16px, 1.667vw, 24px)), calc(100vw - 40px)"
            onOpen={() => open(HERO)}
            priority
            className="aspect-[1060/720] h-auto w-full border border-line bg-placeholder object-cover"
          />
        </div>

        <dl className="grid grid-cols-2 gap-x-4 gap-y-8 pb-16 md:grid-cols-4 md:gap-x-6 md:pb-24">
          {META.map((item) => (
            <div key={item.label} className="flex flex-col gap-2.5 border-t border-ink pt-3">
              <dt className="t-label text-ink-3">{item.label}</dt>
              <dd className="t-body">{item.value}</dd>
            </div>
          ))}
        </dl>

        <section id="impact-metrics" className="scroll-mt-0 bg-subtle px-5 py-16 md:px-10 md:py-24">
          <p className="t-label text-ink-3">Impact Metrics</p>
          <div className="mt-10 grid grid-cols-2 gap-8 md:mt-12 md:grid-cols-4 md:gap-6">
            {METRICS.map((item) => (
              <div key={item.label} className="flex flex-col gap-4 border-t border-ink pt-4">
                <p className="t-h2">{item.number}</p>
                <p className="t-body text-ink-2">{item.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="overview" className="scroll-mt-0 py-16 md:py-24">
          <Rule />
          <div className="pt-6">
            <LabelRow label="Overview">
              <p className="t-h3">
                Nike’s footwear development still depended on legacy tools that hadn’t meaningfully changed in decades.
              </p>
              <p className="t-lead text-ink-2">
                Costing lived in Excel. Status lived in email. Version history lived nowhere reliable. Development Hub was designed to give Footwear Tech Developers a single place to see assigned products, review cost drivers, explore scenarios, and share decisions, without hopping across disconnected systems.
              </p>
            </LabelRow>
          </div>
        </section>

        <section id="the-challenge" className="scroll-mt-0 pb-16 md:pb-24">
          <Rule />
          <div className="pt-6">
            <LabelRow label="Challenge">
              <p className="t-h3">
                An outdated, manual product-development process across disconnected tools created{" "}
                <strong className="font-bold">data inconsistency</strong>,{" "}
                <strong className="font-bold">weak version control</strong>, and{" "}
                <strong className="font-bold">integrity risk</strong>.
              </p>
              <p className="t-body text-ink-2">What that looked like day to day:</p>
              <ul className="t-body list-none text-ink-2">
                <li>• Incomplete material & labor picture in one surface</li>
                <li>• Previous BOMs hard or impossible to retrieve for comparison</li>
                <li>• Single material updates slow to reflect and hard to trust</li>
                <li>• Tool-hopping across Excel, email, and shared drives</li>
              </ul>
            </LabelRow>
          </div>
        </section>

        <div className="pb-16 md:pb-28">
          <ZoomImage
            image={CONTEXT}
            sizes="(min-width: 1604px) 1200px, calc(100vw - 40px)"
            onOpen={() => open(CONTEXT)}
            className="aspect-[1060/560] h-auto w-full border border-line bg-black object-contain"
          />
        </div>

        <section id="approach" className="scroll-mt-0 py-16 md:py-24">
          <Rule />
          <p className="t-label mt-6 text-ink-3">Approach</p>
          <h2 className="t-h2 mt-6">How I got there</h2>
          <img
            src={`${IMG}/approach-arrow.svg`}
            alt=""
            width={1062}
            height={29}
            className="approach-arrow mt-8 h-auto w-full"
          />
          <ol className="mt-8 grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-6">
            {STEPS.map((step) => (
              <li key={step.n} className="flex flex-col gap-3">
                <p className="t-label text-ink-3">{step.n}</p>
                <p className="t-h3">{step.title}</p>
                <p className="t-body text-ink-2">{step.detail}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="research" className="scroll-mt-0 py-16 md:py-24">
          <Rule />
          <div className="flex flex-col gap-6 pt-6">
            <p className="t-label text-ink-3">Research & Synthesis</p>
            <div className="max-w-[46rem]">
              <p className="t-h3">10 User interviews and job shadows were conducted.</p>
              <p className="t-body mt-2 text-ink-2">
                User persona and a journey map were created from the findings and were used to drive design decisions.
              </p>
            </div>
            <ZoomImage image={PERSONA} sizes="(min-width: 1604px) 1200px, calc(100vw - 40px)" onOpen={() => open(PERSONA)} />
            <ZoomImage image={JOURNEY} sizes="(min-width: 1604px) 1200px, calc(100vw - 40px)" onOpen={() => open(JOURNEY)} />
          </div>
        </section>

        <section id="solution" className="scroll-mt-0 py-16 md:py-28">
          <Rule />
          <p className="t-label mt-6 text-ink-3">Solution</p>
          <h2 className="t-h2 mt-10">Focus Areas</h2>
          <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-x-8 md:gap-y-12">
            {WIREFRAMES.map((item) => (
              <article key={item.n} className="flex h-full flex-col gap-6">
                <div>
                  <h3 className="t-h3">
                    {item.n} {item.title}
                  </h3>
                  <p className="t-body mt-2 text-ink-2">{item.detail}</p>
                </div>
                <WireScreen kind={item.kind} />
              </article>
            ))}
          </div>

          <h2 className="t-h2 mt-16 md:mt-24">Key design decisions</h2>
          <div className="mt-10 flex flex-col gap-10 md:gap-12">
            {FEATURES.map((feature) => (
              <FeatureRow
                key={feature.title}
                title={feature.title}
                body={feature.body}
                image={feature.image}
                imageFirst={feature.imageFirst}
                onOpen={() => open(feature.image)}
              />
            ))}
          </div>

          <h2 className="t-h2 mt-16 md:mt-24">Prototype</h2>
          <div className="relative mt-8 aspect-[1060/675] w-full overflow-hidden rounded-[4px] border border-line bg-placeholder">
            <iframe
              src="https://player.vimeo.com/video/1187066429"
              title="Nike Footwear Development prototype"
              className="absolute inset-0 h-full w-full"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            />
          </div>

          <h2 className="t-h2 mt-16 md:mt-24">Future State</h2>
          <div className="mt-10 flex flex-col gap-10 md:gap-12">
            {FUTURE.map((feature) => (
              <FeatureRow
                key={feature.title}
                title={feature.title}
                body={feature.body}
                image={feature.image}
                imageFirst={feature.imageFirst}
                onOpen={() => open(feature.image)}
              />
            ))}
          </div>
        </section>

        <section id="outcomes-and-learnings" className="scroll-mt-0 py-16 md:py-24">
          <Rule />
          <p className="t-label mt-6 text-ink-3">Outcomes & Learnings</p>
          <h2 className="t-h2 mt-8">Outcomes</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-x-10 md:gap-y-8">
            {OUTCOMES.map((item) => (
              <p key={item.lead} className="t-body">
                <strong className="font-bold text-[#009325]">{item.lead}</strong>
                {item.rest}
              </p>
            ))}
          </div>

          <h2 className="t-h2 mt-16">User Testimonials</h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {QUOTES.map((quote) => (
              <li key={quote}>
                <blockquote className="flex h-full flex-col gap-6 rounded-[4px] border border-line bg-subtle p-6">
                  <p className="t-h3">{quote}</p>
                  <p className="t-h3">{QUOTE_BY}</p>
                </blockquote>
              </li>
            ))}
          </ul>

          <h2 className="t-h2 mt-16">Reflections</h2>
          <div className="mt-8 flex max-w-[40rem] flex-col gap-10">
            {REFLECTIONS.map((item) => (
              <div key={item.label} className="flex flex-col gap-6">
                <p className="t-label text-ink-3">{item.label}</p>
                <p className="t-body text-ink-2">{item.text}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      {openIndex !== null ? (
        <ImageLightbox
          images={LIGHTBOX}
          index={openIndex}
          onIndex={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      ) : null}
    </div>
  );
}

export function NikeDevHubHeader({ breadcrumb }: { breadcrumb: ReactNode }) {
  return (
    <header className="page-x pt-[calc(var(--nav-h)+40px)] md:pt-[calc(var(--nav-h)+64px)]">
      <div className="flex w-full flex-col gap-10 md:gap-14">
        {breadcrumb}
        <h1 className="t-h1">Nike Footwear Development</h1>
        <div className="grid items-start gap-8 md:grid-cols-[minmax(0,302px)_minmax(0,302px)_minmax(0,1fr)] md:gap-6">
          <div className="flex flex-col gap-3">
            <p className="t-label text-ink-3">Scope</p>
            <div className="flex flex-wrap gap-2">
              <Tag>Enterprise</Tag>
              <Tag>Web app</Tag>
              <Tag>Internal tool</Tag>
            </div>
          </div>
          <p className="t-lead text-ink-2 md:col-start-3">
            Rebuilding a 30+ year product-development workflow into one platform, cutting task time by nearly 90% for Tech Developers across Nike.
          </p>
        </div>
      </div>
    </header>
  );
}
