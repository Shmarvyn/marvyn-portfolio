export const SITE = {
  name: "Marvyn Anthony",
  email: "marvyn.anthony@gmail.com",
  linkedin: "https://www.linkedin.com/in/marvyn-anthony/",
  dribbble: "https://dribbble.com/Shmarvyn",
  location: "Portland, OR",
  resume: "/MGA_Resume_2026.pdf",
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

export type ProjectCategory = "Product Design" | "UX Research" | "Web Design";

export type ProjectCover = {
  src: string;
  width: number;
  height: number;
  alt: string;
  animated?: boolean;
};

export type Project = {
  slug: string;
  /** Title on the work index. Case study pages use their own headline. */
  title: string;
  category: ProjectCategory;
  description: string;
  /** Role and timeline, when the source page lists them. */
  meta: string;
  cover: ProjectCover;
  /**
   * Hidden studies stay in this list, in `case-studies.ts`, and in
   * `public/images/product-design/`. Set `hidden` to false to restore
   * the index card, next-project link, and case study URL.
   */
  hidden?: boolean;
};

export const PROJECTS: Project[] = [
  {
    slug: "nike-development-hub",
    title: "Nike Footwear Development",
    category: "Product Design",
    description:
      "Rebuilding a 30+ year product-development workflow into one platform, cutting task time by nearly 90% for Tech Developers across Nike.",
    meta: "Senior Product Designer · 2 Years (2024-2025)",
    cover: {
      src: "/images/product-design/nike-development-hub/cover.webp",
      width: 1920,
      height: 1281,
      alt: "Exploded view of a green, red, and gold Nike shoe and its components, the Development Hub cover.",
    },
  },
  {
    slug: "nike-color-hub",
    title: "Nike ColorHub",
    category: "Product Design",
    description:
      "The Nike ColorHUB is an intuitive color library experience integrated into the Digital Creation Ecosystem that enables designers and developers to access, find, use, and manage Nike Colors and Nike Color Palettes.",
    meta: "Senior Product Designer · 2 Years (2022-2024)",
    cover: {
      src: "/images/product-design/nike-color-hub/cover.webp",
      width: 1600,
      height: 900,
      alt: "Desktop monitor showing the Nike Color Library grid of named color swatches, the Color Hub cover.",
    },
  },
  {
    slug: "nike-bill-of-materials",
    title: "Nike Apparel Bill of Materials",
    category: "UX Research",
    description: "A case-study focused on the apparel side of physical product development.",
    meta: "Senior Product Designer · 2 months",
    cover: {
      src: "/images/product-design/nike-bill-of-materials/cover.webp",
      width: 800,
      height: 450,
      alt: "Animated preview of an apparel tech pack on a desktop monitor, with sample-request status moving through accepted, in progress, shipped, and received.",
      animated: true,
    },
  },
  {
    slug: "orange-tours",
    title: "Orange Tours",
    category: "Web Design",
    description:
      "Three heritage river brands needed one digital front door. I designed the information architecture, wireframed the booking paths, and crafted high-fidelity pages that make booking a river trip feel clear, whether you start by river or by activity.",
    meta: "Senior Web Designer · 10 weeks",
    cover: {
      src: "/images/product-design/orange-tours/cover.webp",
      width: 1600,
      height: 900,
      alt: "Desktop monitor showing the Orange Tours homepage: a raft in whitewater and the headline River adventures in Oregon and Idaho.",
    },
  },
  {
    slug: "quality-chain-corp",
    title: "Quality Chain Corp.",
    category: "Web Design",
    description:
      "Quality Chain Corp. is a popular nation-wide manufacturer of tire chains. They are primarily B2B but offer direct-to-consumers as well.",
    meta: "UX/UI Designer · 6 weeks",
    cover: {
      src: "/images/product-design/quality-chain-corp/cover.webp",
      width: 800,
      height: 450,
      alt: "Animated preview of the Quality Chain homepage on a desktop monitor, opening on the Chain Finder over a mountain photograph.",
      animated: true,
    },
  },
  {
    slug: "checkout",
    title: "Checkout & Go",
    category: "Product Design",
    hidden: true,
    description:
      "Customers can walk into a store, scan an item’s barcode using the camera on their phone, add the item to their cart, and simply check out using a digital wallet.",
    meta: "",
    cover: {
      src: "/images/product-design/checkout/cover.webp",
      width: 1917,
      height: 868,
      alt: "Two phones showing the CheckOut splash logo and a scanner pointed at a barcode on bananas.",
    },
  },
  {
    slug: "klaver-mobile-banking",
    title: "Klaver Mobile Banking",
    category: "Product Design",
    hidden: true,
    description: "Klaver is a new German bank that wants to break through the frontiers of online banking.",
    meta: "",
    cover: {
      src: "/images/product-design/klaver-mobile-banking/cover.webp",
      width: 1600,
      height: 900,
      alt: "Purple Klaver Visa card with a teal pattern, stacked on an orange background.",
    },
  },
];

export const PUBLISHED_PROJECTS: Project[] = PROJECTS.filter((project) => !project.hidden);

export function getProject(slug: string): Project | undefined {
  return PUBLISHED_PROJECTS.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): Project {
  const i = PUBLISHED_PROJECTS.findIndex((p) => p.slug === slug);
  return PUBLISHED_PROJECTS[(i + 1) % PUBLISHED_PROJECTS.length];
}

export type GalleryImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  client?: string;
};

export type GalleryProject = {
  slug: string;
  cover: Omit<GalleryImage, "client">;
  title: string;
  description?: string;
  year: string;
  images: GalleryImage[];
};

// Imported from https://marvynanthony.myportfolio.com/ (project order, covers,
// titles, descriptors, and years as listed on /work). Image clients are the
// "Client:" credits printed inside the artwork itself.
export const GALLERY_PROJECTS: GalleryProject[] = [
  {
    slug: "ebb-ember",
    cover: { src: "/graphic-design/ebb-ember-cover.webp", width: 1920, height: 1082, alt: "Ebb & Ember Floating Sauna logo on the side of a floating sauna." },
    title: "Ebb & Ember",
    year: "2025",
    images: [
      { src: "/graphic-design/ebb-ember-01.webp", width: 2400, height: 1800, alt: "Ebb & Ember Floating Sauna logo, a flame inside a water droplet over ripples, shown on the side of a floating sauna." },
      { src: "/graphic-design/ebb-ember-02.webp", width: 1920, height: 1080, alt: "Ebb & Ember Sauna Co. logo centered over a dark, misty forest photograph." },
      { src: "/graphic-design/ebb-ember-03.webp", width: 1920, height: 1080, alt: "Brand guide page for the Ebb & Ember logo, showing vertical and horizontal lockups on a dark background." },
      { src: "/graphic-design/ebb-ember-04.webp", width: 1920, height: 1080, alt: "The Ebb & Ember logo on four color fields: pale green, sage, copper, and charcoal." },
      { src: "/graphic-design/ebb-ember-05.webp", width: 1920, height: 1080, alt: "Brand guide page for the Ebb & Ember color palette." },
      { src: "/graphic-design/ebb-ember-06.webp", width: 1920, height: 1080, alt: "Brand guide page for Ebb & Ember typography, set in Basal and Inter." },
    ],
  },
  {
    slug: "kyth",
    cover: { src: "/graphic-design/kyth-cover.webp", width: 1916, height: 1080, alt: "KYTH logo mark on blade signs mounted to a building facade." },
    title: "KYTH",
    description: "Brand Identity & Style Guide",
    year: "2025",
    images: [
      { src: "/graphic-design/kyth-01.webp", width: 1920, height: 1080, alt: "KYTH logo mark on two blade signs mounted to a building facade." },
      { src: "/graphic-design/kyth-02.webp", width: 1920, height: 1080, alt: "KYTH website shown on a desktop monitor against a taupe background." },
      { src: "/graphic-design/kyth-03.webp", width: 1920, height: 1080, alt: "KYTH style guide board with the logo mark, wordmark, a photograph of a team working together, the tagline, and the typeface." },
    ],
  },
  {
    slug: "gungnir-specialty-coffee",
    cover: { src: "/graphic-design/gungnir-specialty-coffee-cover.webp", width: 1920, height: 1082, alt: "Gungnir Specialty Coffee bags laid out diagonally on a white surface." },
    title: "Gungnir Specialty Coffee",
    description: "Brand Design and Style Guide",
    year: "2019",
    images: [
      { src: "/graphic-design/gungnir-specialty-coffee-01.webp", width: 2400, height: 1360, alt: "Gungnir Specialty Coffee bags with the logomark, laid out diagonally on a white surface." },
      { src: "/graphic-design/gungnir-specialty-coffee-02.webp", width: 2400, height: 1360, alt: "Gungnir Specialty Coffee paper cup and red lid floating above a red band." },
      { src: "/graphic-design/gungnir-specialty-coffee-03.webp", width: 1080, height: 835, alt: "Style guide page for the Gungnir logotype and logomark, which combines a Norse illustration with a coffee plant." },
      { src: "/graphic-design/gungnir-specialty-coffee-04.webp", width: 2400, height: 1855, alt: "Style guide page for the Gungnir color palette: deep plum, gold, red, and olive." },
    ],
  },
  {
    slug: "monolith-climbing",
    cover: { src: "/graphic-design/monolith-climbing-cover.webp", width: 1080, height: 607, alt: "Person seen from behind wearing a navy Monolith Climbing T-shirt beside a river with a city skyline." },
    title: "Monolith Climbing",
    description: "Brand and Apparel Design",
    year: "2018",
    images: [
      { src: "/graphic-design/monolith-climbing-01.webp", width: 1080, height: 720, alt: "Person seen from behind wearing a navy Monolith Climbing T-shirt beside a river with a city skyline." },
      { src: "/graphic-design/monolith-climbing-02.webp", width: 1080, height: 648, alt: "Gray T-shirt back printed with a mountain graphic and the words Monolith Climbing, Climber's Paradise." },
      { src: "/graphic-design/monolith-climbing-03.webp", width: 1080, height: 648, alt: "Black T-shirt back printed with Monolith Climbing Club, PDX, Est. MMXVIII, Oregon, on a tan background." },
      { src: "/graphic-design/monolith-climbing-04.webp", width: 1080, height: 648, alt: "White T-shirt back printed with a topographic map graphic and the word Monolith, on a black background." },
      { src: "/graphic-design/monolith-climbing-05.webp", width: 1080, height: 648, alt: "Navy T-shirt back printed with a striped mark and the words Monolith Climbing Co." },
      { src: "/graphic-design/monolith-climbing-06.webp", width: 1080, height: 720, alt: "Climber in a yellow Monolith T-shirt reaching across an indoor bouldering wall." },
      { src: "/graphic-design/monolith-climbing-07.webp", width: 960, height: 1200, alt: "Hand holding a dark green Monolith shirt with an interlocking monogram, over climbing carabiners." },
      { src: "/graphic-design/monolith-climbing-08.webp", width: 960, height: 1200, alt: "Person adjusting a black cap with a Monolith Climbing patch, wearing a dark green shirt with the monogram." },
      { src: "/graphic-design/monolith-climbing-09.webp", width: 1200, height: 800, alt: "Person in a cap and dark green Monolith Climbing T-shirt peering over a wooden fence." },
    ],
  },
  {
    slug: "picassos-portland-picante",
    cover: { src: "/graphic-design/picassos-portland-picante-cover.webp", width: 1200, height: 676, alt: "Jar of Picasso's salsa with the circular logo, photographed on a dark background." },
    title: "Picasso's Portland Picante",
    description: "Brand Design and Marketing Strategy",
    year: "2018",
    images: [
      { src: "/graphic-design/picassos-portland-picante-01.webp", width: 1200, height: 800, alt: "Jar of Picasso's salsa with the circular logo, photographed on a dark background." },
      { src: "/graphic-design/picassos-portland-picante-02.webp", width: 1080, height: 506, alt: "Picasso's logo, a circle containing angular mountain-like lines, in red on charcoal." },
      { src: "/graphic-design/picassos-portland-picante-03.webp", width: 1080, height: 506, alt: "Picasso's logo in white on a red background." },
    ],
  },
  {
    slug: "analogue",
    cover: { src: "/graphic-design/analogue-cover.webp", width: 1920, height: 1082, alt: "Analogue magazine cover mockup, a standing issue with a pattern of cassette tapes." },
    title: "Analogue",
    description: "Audiophile Magazine",
    year: "2019",
    images: [
      { src: "/graphic-design/analogue-01.webp", width: 2400, height: 1798, alt: "Analogue magazine cover mockup, a standing issue with a pattern of cassette tapes." },
      { src: "/graphic-design/analogue-02.webp", width: 1920, height: 2715, alt: "Analogue magazine page with a Release Radar portrait photo and an article titled Riding the Waves of Time, a review of Tame Impala's The Slow Rush." },
      { src: "/graphic-design/analogue-03.webp", width: 1920, height: 2715, alt: "Analogue magazine page continuing the Tame Impala review, with album artwork and a concert photograph." },
    ],
  },
  {
    slug: "logo-design",
    cover: { src: "/graphic-design/logo-design-cover.webp", width: 757, height: 427, alt: "Shinchi logo, a pink Korean wordmark with an illustrated woman, on pale green." },
    title: "Logo Design",
    description: "A Series of Commissioned Brand Marks",
    year: "2022",
    images: [
      { src: "/graphic-design/logo-design-01.webp", width: 1080, height: 506, alt: "Daydrink honey wine elixir logo, a gold diamond mark on deep burgundy.", client: "Daydrink Brewing" },
      { src: "/graphic-design/logo-design-02.webp", width: 1080, height: 506, alt: "Gungnir Specialty Coffee logo, a gold coffee-plant mark on dark plum.", client: "Gungnir Coffee Roasters" },
      { src: "/graphic-design/logo-design-03.webp", width: 1080, height: 506, alt: "Lupin logo, an outlined three-dimensional letter L crossed by a thin diagonal line, above the Lupin wordmark, on white.", client: "Lupin LLC" },
      { src: "/graphic-design/logo-design-04.webp", width: 1080, height: 506, alt: "Monolith Climbing monogram logo in gold on black.", client: "Monolith Climbing" },
      { src: "/graphic-design/logo-design-05.webp", width: 1080, height: 506, alt: "Picasso's logo in white on red.", client: "Picasso Bros." },
      { src: "/graphic-design/logo-design-06.webp", width: 1080, height: 506, alt: "Shinchi logo, a pink Korean wordmark with an illustrated woman, on pale green.", client: "Shinchi Kimchi" },
      { src: "/graphic-design/logo-design-07.webp", width: 1080, height: 506, alt: "Slipshod Cavalier script wordmark in cream with a gold outline, on near-black." },
    ],
  },
  {
    slug: "posters",
    cover: { src: "/graphic-design/posters-cover.webp", width: 1920, height: 1080, alt: "Framed Circa Survive Descensus poster leaning against a white wall." },
    title: "Posters",
    description: "A Series of Swiss-styled Illustrations",
    year: "2020",
    images: [
      { src: "/graphic-design/posters-01.webp", width: 2400, height: 1602, alt: "Framed Circa Survive Descensus poster leaning against a white wall, with a black striped cross and a red dot." },
      { src: "/graphic-design/posters-02.webp", width: 1920, height: 2560, alt: "Circa Survive poster for The Amulet Tour at Hollywood Palladium, Los Angeles, with a large pink-to-yellow gradient X." },
      { src: "/graphic-design/posters-03.webp", width: 1920, height: 2560, alt: "Circa Survive poster for the Blue Sky Noise 10th anniversary tour at Crystal Ballroom, Portland, with an interlocking multicolor lattice." },
      { src: "/graphic-design/posters-04.webp", width: 2400, height: 1602, alt: "Framed Tame Impala Currents poster leaning against a white wall, with black stripes, wavy lines, and a purple sphere on a pink-to-yellow gradient." },
      { src: "/graphic-design/posters-05.webp", width: 721, height: 961, alt: "Tame Impala Innerspeaker poster with concentric blue and yellow circles and a red disc on near-black." },
      { src: "/graphic-design/posters-06.webp", width: 721, height: 961, alt: "Tame Impala Lonerism poster with magenta stripes, a blue gradient triangle, and a yellow dot." },
    ],
  },
];

export function getGalleryProject(slug: string) {
  return GALLERY_PROJECTS.find((p) => p.slug === slug);
}

export function getAdjacentGalleryProjects(slug: string) {
  const i = GALLERY_PROJECTS.findIndex((p) => p.slug === slug);
  const n = GALLERY_PROJECTS.length;
  return {
    previous: GALLERY_PROJECTS[(i - 1 + n) % n],
    next: GALLERY_PROJECTS[(i + 1) % n],
  };
}

export const EXPERIENCE = [
  {
    dates: "Apr 2026 – Present",
    company: "Oats Marketing",
    role: "Senior Product Designer · Portland, OR",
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
