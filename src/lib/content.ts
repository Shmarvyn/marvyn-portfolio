export const SITE = {
  name: "Marvyn Anthony",
  email: "marvyn.anthony@gmail.com",
  linkedin: "https://www.linkedin.com/in/marvyn-anthony/",
  dribbble: "https://dribbble.com/Shmarvyn",
  location: "Portland, OR",
};

export const NAV_LINKS = [
  { label: "Product Design", href: "/product-design" },
  { label: "Graphic Design", href: "/graphic-design" },
  { label: "About Me", href: "/about" },
] as const;

export const STATS = [
  { number: "8+", label: "Years in design" },
  { number: "20+", label: "Large scale projects delivered" },
  { number: "13,000+", label: "Users directly impacted" },
] as const;

export type ProjectCategory = "Enterprise" | "Website" | "Mobile";

export type Project = {
  slug: string;
  title: string;
  tags: string;
  category: ProjectCategory;
  description: string;
  meta: string;
  role: string;
  timeline: string;
};

export const PROJECT_CATEGORIES: ProjectCategory[] = ["Enterprise", "Website", "Mobile"];

export const PROJECTS: Project[] = [
  {
    slug: "nike-development-hub",
    title: "Nike Development Hub",
    tags: "ENTERPRISE · WEB APP",
    category: "Enterprise",
    description:
      "Rebuilding a 30+ year product-development workflow into one platform, cutting task time by nearly 90% for Tech Developers across Nike.",
    meta: "Senior Product Designer · 2024–2025",
    role: "Senior Product Designer",
    timeline: "2 Years (2024–2025)",
  },
  {
    slug: "nike-color-hub",
    title: "Nike Color Hub",
    tags: "ENTERPRISE · DESIGN SYSTEM TOOL",
    category: "Enterprise",
    description:
      "An intuitive color library inside Nike’s Digital Creation Ecosystem to access, find, use, and manage Nike Colors and Palettes.",
    meta: "Senior Product Designer · 2022–2024",
    role: "Senior Product Designer",
    timeline: "2 Years (2022–2024)",
  },
  {
    slug: "nike-bill-of-materials",
    title: "Nike Bill of Materials",
    tags: "ENTERPRISE · APPAREL",
    category: "Enterprise",
    description:
      "A case study focused on the apparel side of physical product development: balancing material quality with strict cost targets.",
    meta: "Senior Product Designer · 2 months",
    role: "Senior Product Designer",
    timeline: "2 months",
  },
  {
    slug: "orange-tours",
    title: "Orange Tours — Website Overhaul",
    tags: "WEBSITE · BOOKING",
    category: "Website",
    description:
      "A website that helps adventurers find their trip: one digital front door for three heritage river brands.",
    meta: "Senior Web Designer · 10 weeks",
    role: "Senior Web Designer",
    timeline: "10 weeks",
  },
  {
    slug: "quality-chain-corp",
    title: "Quality Chain Corporation",
    tags: "WEBSITE · B2B + D2C",
    category: "Website",
    description:
      "Website refresh and optimization for a nation-wide tire chain manufacturer, including a rethink of the “Find Your Chain” tool.",
    meta: "UX/UI Designer · 6 weeks",
    role: "UX/UI Designer",
    timeline: "6 weeks",
  },
  {
    slug: "checkout",
    title: "CheckOut — Shop & Go",
    tags: "MOBILE · CONCEPT",
    category: "Mobile",
    description:
      "A scan-and-pay system that lets shoppers skip the checkout line and pay with a digital wallet.",
    meta: "UX/UI Designer · Concept",
    role: "UX/UI Designer",
    timeline: "Concept",
  },
  {
    slug: "klaver-mobile-banking",
    title: "Klaver Mobile Banking",
    tags: "MOBILE · FINTECH",
    category: "Mobile",
    description:
      "A mobile banking concept for a new German bank built for millennials, young professionals, and worldwide currencies.",
    meta: "UX/UI Designer · Concept",
    role: "UX/UI Designer",
    timeline: "Concept",
  },
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): Project {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  return PROJECTS[(i + 1) % PROJECTS.length];
}

export type CaseStudyDetail = {
  scope: string[];
  team: string;
  tools: string;
  metrics: { number: string; label: string }[];
  overviewLead: string;
  overviewBody: string;
  challengeLead: string;
  challengeIntro: string;
  challengePoints: string[];
  outcomes: string;
};

const DEV_HUB_DETAIL: CaseStudyDetail = {
  scope: ["Enterprise", "Web app", "Internal tool"],
  team: "1 Designer, 1 PM, 8 engineers",
  tools: "Figma, Miro, Cursor",
  metrics: [
    { number: "13,000+", label: "Enterprise users" },
    { number: "66%+", label: "NPS score increase" },
    { number: "8x", label: "Faster time spent" },
    { number: "Millions+", label: "Saved in costs" },
  ],
  overviewLead:
    "Nike’s footwear development still depended on legacy tools that hadn’t meaningfully changed in decades.",
  overviewBody:
    "Costing lived in Excel. Status lived in email. Version history lived nowhere reliable. Development Hub was designed to give Footwear Tech Developers a single place to see assigned products, review cost drivers, explore scenarios, and share decisions, without hopping across disconnected systems.",
  challengeLead:
    "An outdated, manual product-development process across disconnected tools created data inconsistency, weak version control, and integrity risk.",
  challengeIntro: "What that looked like day to day:",
  challengePoints: [
    "Tech Devs couldn’t get a complete material + labor cost picture in one surface",
    "Previous CBDs were hard or impossible to retrieve for comparison",
  ],
  outcomes:
    "Placeholder: summarize the measurable outcomes (13,000+ enterprise users, nearly 90% faster task time) and what I would do differently next time.",
};

export function getCaseStudyDetail(project: Project): CaseStudyDetail {
  if (project.slug === "nike-development-hub") return DEV_HUB_DETAIL;
  return {
    scope: project.tags.split(" · ").map((t) => t.charAt(0) + t.slice(1).toLowerCase()),
    team: "Placeholder: team size and roles",
    tools: "Figma, Miro",
    metrics: [
      { number: "00", label: "Placeholder metric" },
      { number: "00%", label: "Placeholder metric" },
      { number: "0x", label: "Placeholder metric" },
      { number: "00+", label: "Placeholder metric" },
    ],
    overviewLead: project.description,
    overviewBody:
      "Placeholder: describe the context, the people this was for, and what the project set out to change.",
    challengeLead: "Placeholder: state the core problem in one or two sentences.",
    challengeIntro: "What that looked like day to day:",
    challengePoints: [
      "Placeholder: a concrete symptom of the problem",
      "Placeholder: a second concrete symptom of the problem",
    ],
    outcomes:
      "Placeholder: summarize the measurable outcomes and what I would do differently next time.",
  };
}

export const APPROACH_STEPS = [
  { title: "Research", detail: "Focus areas · User needs" },
  { title: "Synthesis", detail: "Persona · User journey" },
  { title: "Ideation", detail: "Wireframes · Information architecture · User flows" },
  { title: "Validation", detail: "High-fidelity designs · Usability testing" },
];

export const KEY_FEATURES = [
  {
    title: "Assigned products in one view",
    body: "Placeholder: describe the problem this solved, the design decision, and the result.",
  },
  {
    title: "Cost drivers and scenarios",
    body: "Placeholder: describe the problem this solved, the design decision, and the result.",
  },
];

export type GalleryCategory = "Logos" | "Branding" | "Print";
export type GalleryRatio = "landscape" | "square" | "portrait" | "tall";

export type GalleryItem = {
  id: string;
  column: 0 | 1 | 2;
  ratio: GalleryRatio;
  category: GalleryCategory;
  caption: string;
};

export const GALLERY_CATEGORIES: GalleryCategory[] = ["Logos", "Branding", "Print"];

const CAPTION = "Project name · Client · Year";

export const GALLERY: GalleryItem[] = [
  { id: "g1", column: 0, ratio: "portrait", category: "Logos", caption: CAPTION },
  { id: "g2", column: 1, ratio: "tall", category: "Branding", caption: CAPTION },
  { id: "g3", column: 2, ratio: "landscape", category: "Print", caption: CAPTION },
  { id: "g4", column: 0, ratio: "landscape", category: "Branding", caption: CAPTION },
  { id: "g5", column: 1, ratio: "square", category: "Print", caption: CAPTION },
  { id: "g6", column: 2, ratio: "portrait", category: "Logos", caption: CAPTION },
  { id: "g7", column: 0, ratio: "square", category: "Print", caption: CAPTION },
  { id: "g8", column: 1, ratio: "tall", category: "Logos", caption: CAPTION },
  { id: "g9", column: 2, ratio: "landscape", category: "Branding", caption: CAPTION },
  { id: "g10", column: 1, ratio: "square", category: "Branding", caption: CAPTION },
  { id: "g11", column: 2, ratio: "square", category: "Print", caption: CAPTION },
];

export const EXPERIENCE = [
  {
    dates: "Apr 2026 – Present",
    company: "Oats Marketing",
    role: "Senior Web Designer · Portland, OR",
    summary:
      "Led website redesigns from discovery through launch, with sitemaps and information architecture that improved navigation and increased online bookings by up to 18%.",
  },
  {
    dates: "Jun 2024 – Nov 2025",
    company: "Nike",
    role: "Senior Digital Product Designer · Beaverton, OR",
    summary:
      "Led end-to-end UX for three large-scale products supporting 13,000+ users, modernizing legacy systems and improving production time by 90%.",
  },
  {
    dates: "Jun 2022 – Jun 2024",
    company: "Nike",
    role: "UX Designer · Beaverton, OR",
    summary:
      "Designed and launched two enterprise web products that reduced task time by up to 87.5% for internal teams.",
  },
  {
    dates: "May 2021 – Jun 2022",
    company: "Graybox",
    role: "UX/UI Designer · Portland, OR",
    summary:
      "Designed 20+ digital experiences across marketing sites, e-commerce, and web applications, and built scalable, modular design systems.",
  },
  {
    dates: "Apr 2017 – Present",
    company: "Freelance",
    role: "UX/UI & Brand Designer · Portland, OR",
    summary:
      "Websites on Webflow, Squarespace, and Shopify, plus 10+ logos and branding systems for local businesses.",
  },
];

export const EDUCATION = [
  {
    school: "Cal State University, Los Angeles",
    detail: "B.S., Business & Economics, Marketing Management · Jun 2016",
  },
  {
    school: "California Institute of the Arts",
    detail: "UXUI Design Certification · Jun 2020",
  },
];

export const TOOLS = [
  "Figma",
  "Sketch",
  "Miro",
  "Jira",
  "CursorAI",
  "Claude",
  "InVision",
  "Confluence",
  "Asana",
  "Adobe Creative Suite",
];

export const CAPABILITIES = [
  "Accessibility",
  "Branding",
  "Color Theory",
  "Design Principles",
  "Design Systems",
  "Information Architecture",
  "Prototyping",
  "Storyboarding",
  "Usability Testing",
  "User Flows",
  "Wireframes",
  "UX Strategy",
];
