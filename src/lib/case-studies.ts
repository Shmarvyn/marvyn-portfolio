/**
 * Product design case studies imported from https://marvynux.design/.
 * Copy is the published page text. Images are optimized WebP of the
 * original Framer assets; see docs/product-design-originals in the
 * project store for the untouched files.
 */

export type StudyImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  animated?: boolean;
};

export type StudyBlock =
  | { type: "meta"; items: { label: string; value: string }[] }
  | { type: "metrics"; items: { number: string; label: string }[] }
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "paragraph"; text: string; kicker?: boolean }
  | { type: "list"; items: string[] }
  | { type: "quote"; text: string; attribution?: string }
  | { type: "image"; image: StudyImage; label?: string; caption?: string }
  | { type: "grid"; images: StudyImage[] }
  | { type: "tiles"; items: { image: StudyImage; label: string }[] }
  | { type: "video"; vimeoId: string; title: string };

export type CaseStudy = {
  slug: string;
  title: string;
  lede?: string;
  blocks: StudyBlock[];
};

export type StudySection = { id: string; label: string };

/** In-page nav entries. Level-2 headings are the sections of a study. */
export function caseStudySections(blocks: StudyBlock[]): {
  sections: StudySection[];
  headingIds: Array<string | null>;
} {
  const seen = new Map<string, number>();
  const sections: StudySection[] = [];
  const headingIds = blocks.map((block) => {
    if (block.type !== "heading" || block.level !== 2) return null;
    const id = uniqueSectionId(block.text, seen);
    sections.push({ id, label: block.text.replace(/\s+/g, " ").trim() });
    return id;
  });
  return { sections, headingIds };
}

function uniqueSectionId(text: string, seen: Map<string, number>) {
  const base =
    text
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/&/g, " and ")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 48) || "section";
  const count = (seen.get(base) ?? 0) + 1;
  seen.set(base, count);
  return count === 1 ? base : `${base}-${count}`;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    "slug": "nike-development-hub",
    "title": "Nike Development Hub",
    "blocks": [
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/nike-development-hub/01.webp",
          "width": 1391,
          "height": 965,
          "alt": "Exploded view of a green, red, and gold Nike shoe, with the sole, insole, laces, and other components laid out on a light background.",
          "animated": false
        }
      },
      {
        "type": "meta",
        "items": [
          {
            "label": "ROLE",
            "value": "Senior Product Designer"
          },
          {
            "label": "TIMELINE",
            "value": "2 Years (2024-2025)"
          },
          {
            "label": "TEAM",
            "value": "1 Designer, 1 PM, 8 engineers"
          },
          {
            "label": "TOOLS",
            "value": "Figma, Miro, Cursor"
          }
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Impact Metrics"
      },
      {
        "type": "metrics",
        "items": [
          {
            "number": "13,000+",
            "label": "Enterprise Users"
          },
          {
            "number": "66%+",
            "label": "NPS Score Increase"
          },
          {
            "number": "8x Faster",
            "label": "Time spent"
          },
          {
            "number": "Millions+",
            "label": "Saved in costs"
          }
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Overview"
      },
      {
        "type": "paragraph",
        "text": "Nike’s footwear development still depended on legacy tools that hadn’t meaningfully changed in decades. Costing lived in Excel. Status lived in email. Version history lived nowhere reliable."
      },
      {
        "type": "paragraph",
        "text": "Development Hub was designed to give Footwear Tech Developers a single place to see assigned products, review cost drivers, explore scenarios, and share decisions, without hopping across disconnected systems."
      },
      {
        "type": "paragraph",
        "text": "I led discovery and end-to-end product design, partnering closely with the PM and engineering team from research through release."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "The Challenge"
      },
      {
        "type": "paragraph",
        "text": "An outdated, manual product-development process across disconnected tools created data inconsistency, weak version control, and integrity risk."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "What that looked like day to day:"
      },
      {
        "type": "list",
        "items": [
          "Tech Devs couldn’t get a complete material + labor cost picture in one surface",
          "Previous CBDs were hard or impossible to retrieve for comparison",
          "Updates to a single material price were slow to reflect and hard to trust",
          "Collaboration shifted from shared costing work to isolated, reactive cleanup",
          "Spreadsheet macros helped power users — and locked everyone else out of clarity"
        ]
      },
      {
        "type": "grid",
        "images": [
          {
            "src": "/images/product-design/nike-development-hub/02.webp",
            "width": 672,
            "height": 727,
            "alt": "Screenshot of a Nike bill of materials for a Dunk Low Retro, listing upper parts, materials, and color codes.",
            "animated": false
          },
          {
            "src": "/images/product-design/nike-development-hub/03.webp",
            "width": 343,
            "height": 540,
            "alt": "A person lying on the floor beside a printed spreadsheet longer than they are, hands covering their face.",
            "animated": false
          },
          {
            "src": "/images/product-design/nike-development-hub/04.webp",
            "width": 1406,
            "height": 486,
            "alt": "A material-cost spreadsheet annotated with quotes from a footwear tech developer about overwhelming data, unclear steps, and too many files.",
            "animated": false
          },
          {
            "src": "/images/product-design/nike-development-hub/05.webp",
            "width": 452,
            "height": 214,
            "alt": "Diagram linking a Nike Dunk to five inputs: materials, color, last, part, and tool.",
            "animated": false
          }
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Research & discovery"
      },
      {
        "type": "paragraph",
        "text": "I ran interviews, watched workflow demos, and reviewed screen recordings with Footwear Tech Developers and adjacent partners."
      },
      {
        "type": "paragraph",
        "text": "What we heard"
      },
      {
        "type": "quote",
        "text": "“I need the full costing picture (materials and labor) without rebuilding it every time.”"
      },
      {
        "type": "paragraph",
        "text": "What we learned"
      },
      {
        "type": "paragraph",
        "text": "The job isn’t entering cost data. It’s influencing a cost/value decision before the next gate."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "User Persona"
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/nike-development-hub/06.webp",
          "width": 156,
          "height": 156,
          "alt": "Illustrated portrait of Taylor, the footwear tech developer persona.",
          "animated": false
        }
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Taylor"
      },
      {
        "type": "paragraph",
        "text": "WHQ FOOTWEAR TECH DEVELOPER",
        "kicker": true
      },
      {
        "type": "paragraph",
        "text": "Location",
        "kicker": true
      },
      {
        "type": "paragraph",
        "text": "World Headquarters"
      },
      {
        "type": "paragraph",
        "text": "Role",
        "kicker": true
      },
      {
        "type": "paragraph",
        "text": "Footwear Tech Developer"
      },
      {
        "type": "paragraph",
        "text": "Tools",
        "kicker": true
      },
      {
        "type": "paragraph",
        "text": "Adobe PDF, PCX, PCM, Excel, Outlook, Powerpoint"
      },
      {
        "type": "paragraph",
        "text": "Collaborators",
        "kicker": true
      },
      {
        "type": "paragraph",
        "text": "Footwear designers, PCC counterparts, Category teammates"
      },
      {
        "type": "list",
        "items": [
          "Ensures the FW product is hitting the brief according to what marketing and design have defined",
          "Communicates to the product team the cost drivers and inform/influence product teams for any necessary cost value trade-offs",
          "Delivers maximum product value to the consumer ensuring every penny spent is deliberate"
        ]
      },
      {
        "type": "paragraph",
        "text": "What's working",
        "kicker": true
      },
      {
        "type": "list",
        "items": [
          "Great teammates.",
          "Macros are fantastic in the CBD to find things quickly",
          "The CBD's excel version is you can customize the sheet to look at the most relevant information."
        ]
      },
      {
        "type": "paragraph",
        "text": "What's NOT working",
        "kicker": true
      },
      {
        "type": "list",
        "items": [
          "Unable to provide the complete costing picture of material and labor.",
          "Frustrated by the overwhelming amount of data that don't need",
          "Need to be proactive versus reactive with product costs.",
          "Getting the Previous CBD is not possible, so it is hard to make a comparison with the old ones",
          "After CDA, now its only me (costing), instead of collaborating with someone else (costing engineers)",
          "It is hard to make updates on one material price and seeing the change"
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Product Team Design Process"
      },
      {
        "type": "list",
        "items": [
          "Research"
        ]
      },
      {
        "type": "paragraph",
        "text": "Conducted user interviews and gathered feedback from demos and screen recordings to identify user needs and product opportunities."
      },
      {
        "type": "list",
        "items": [
          "Feature Scope"
        ]
      },
      {
        "type": "paragraph",
        "text": "Met with stakeholders to define the feature based on research insights. We aligned on MVP priorities while also mapping out ideas for future iterations."
      },
      {
        "type": "list",
        "items": [
          "User Flow & Designs"
        ]
      },
      {
        "type": "paragraph",
        "text": "Created user flows, wireframes, and high-fidelity designs to visualize the experience. These helped the team align on structure, interaction, and visual direction early."
      },
      {
        "type": "list",
        "items": [
          "Feedback"
        ]
      },
      {
        "type": "paragraph",
        "text": "Collaborated with developers to refine patterns for performance and feasibility. Collected user feedback through prototypes to validate whether the design met their needs."
      },
      {
        "type": "list",
        "items": [
          "Final Designs"
        ]
      },
      {
        "type": "paragraph",
        "text": "Incorporated input from users, developers, and stakeholders to finalize designs. Ensured clarity, consistency, and design system alignment for a smooth build process."
      },
      {
        "type": "list",
        "items": [
          "Build & Release"
        ]
      },
      {
        "type": "paragraph",
        "text": "The dev team built the feature based on final designs. After internal QA and product review, it was released to users and monitored for feedback and improvements."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "User flow"
      },
      {
        "type": "paragraph",
        "text": "A simplified Tech Dev path - from assigned product to a shareable, gate-ready decision."
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/nike-development-hub/07.webp",
          "width": 2400,
          "height": 935,
          "alt": "User flow titled From assigned product to finalized CBD, six steps from the dashboard through scenario planning to gate approval.",
          "animated": false
        }
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Storyboard"
      },
      {
        "type": "paragraph",
        "text": "How a Tech Dev moves from “what’s assigned?” to “here’s the recommendation.”"
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/nike-development-hub/08.webp",
          "width": 2400,
          "height": 1124,
          "alt": "Low-fidelity wireframes of four Development Hub screens: dashboard, product detail, scenario planning, and compare.",
          "animated": false
        }
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Hi-fidelity Designs"
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/nike-development-hub/09.webp",
          "width": 1725,
          "height": 963,
          "alt": "Development Hub dashboard greeting Taylor, with product counts and a grid of assigned Vomero Premium shoes.",
          "animated": false
        },
        "label": "DASHBOARD",
        "caption": "Products Assigned - Grid View"
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/nike-development-hub/10.webp",
          "width": 1725,
          "height": 963,
          "alt": "Development Hub dashboard in list view, with style number, status, season, and developer columns.",
          "animated": false
        },
        "caption": "Products Assigned - List View"
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/nike-development-hub/11.webp",
          "width": 1725,
          "height": 963,
          "alt": "Product details page for Vomero Premium showing the cost breakdown table and performance risks.",
          "animated": false
        },
        "label": "DETAIL PAGE / SCENARIO PLANNING",
        "caption": "Product Details - CBD (Cost Breakdown)"
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/nike-development-hub/12.webp",
          "width": 1725,
          "height": 963,
          "alt": "Product details cost breakdown with a material number selected.",
          "animated": false
        },
        "caption": "Product Details - Version History & Scenario Planning"
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/nike-development-hub/13.webp",
          "width": 1725,
          "height": 963,
          "alt": "Compare view of two Vomero Premium colorways side by side, with cost and risk summaries.",
          "animated": false
        },
        "label": "COMPARE FEATURE",
        "caption": "Compare Page"
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Prototype"
      },
      {
        "type": "video",
        "vimeoId": "1187066429",
        "title": "Prototype walkthrough of Nike Development Hub"
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Future State"
      },
      {
        "type": "grid",
        "images": [
          {
            "src": "/images/product-design/nike-development-hub/14.webp",
            "width": 1725,
            "height": 971,
            "alt": "Dark future-state product page for Vomero Premium, with a large shoe, performance risks, and a BOM breakdown.",
            "animated": false
          },
          {
            "src": "/images/product-design/nike-development-hub/15.webp",
            "width": 1725,
            "height": 971,
            "alt": "Dark future-state detail of the same shoe, with the swoosh highlighted and a comment about a delayed material.",
            "animated": false
          }
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Result"
      },
      {
        "type": "heading",
        "level": 2,
        "text": "A modern, centralized platform that speeds collaboration and enables faster, data-driven decision-making."
      },
      {
        "type": "tiles",
        "items": [
          {
            "image": {
              "src": "/images/product-design/nike-development-hub/16.webp",
              "width": 164,
              "height": 164,
              "alt": "Pixel icon of a hand giving a thumbs-up, labeled Modern UI on the page.",
              "animated": false
            },
            "label": "MODERN UI"
          },
          {
            "image": {
              "src": "/images/product-design/nike-development-hub/17.webp",
              "width": 171,
              "height": 171,
              "alt": "Pixel icon of a central node linked to surrounding nodes, labeled Centralized data on the page.",
              "animated": false
            },
            "label": "CENTRALIZED DATA"
          },
          {
            "image": {
              "src": "/images/product-design/nike-development-hub/18.webp",
              "width": 171,
              "height": 171,
              "alt": "Pixel icon of people connected around a screen, labeled In-tool collaboration on the page.",
              "animated": false
            },
            "label": "IN-TOOL COLLABORATION"
          }
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "User Testimonials"
      },
      {
        "type": "quote",
        "text": "“I like the clean formatting & easy navigation”"
      },
      {
        "type": "quote",
        "text": "“This will be really helpful in scenario planning and sharing ideas”"
      },
      {
        "type": "quote",
        "text": "“I really like that all of my projects are in one place”"
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Reflections"
      },
      {
        "type": "paragraph",
        "text": "PLATFORM POTENTIAL",
        "kicker": true
      },
      {
        "type": "paragraph",
        "text": "Nike has been doing things a specific way for a very long time. Some of the processes are silo'd and some of the legacy tools are upwards of about 30+ years old. There are opportunities to not only update the working model for costing, but to also rethink and modernize the entire development space to allow physical product developers a space where they can do their entire job all in one place."
      },
      {
        "type": "paragraph",
        "text": "SME ENGAGEMENT",
        "kicker": true
      },
      {
        "type": "paragraph",
        "text": "Engaging with subject matter experts is a delicate balance. While it's good to have user input during the design process, I've found that engaging with core users too frequently can hold back progress."
      },
      {
        "type": "paragraph",
        "text": "STAKEHOLDER EXPECTATIONS",
        "kicker": true
      },
      {
        "type": "paragraph",
        "text": "When I came into this project, there had already been an effort to modernize the costing process. Once I joined there were timelines and expectations around design deliverables. Part of managing expectations was to have frequent syncs with product and engineering teams to discuss timelines and deliverables. This allowed for a collaborative and transparent working relationship."
      }
    ],
    "lede": "Rebuilding a 30+ year product-development workflow into one platform, cutting task time by nearly 90% for Tech Developers across Nike."
  },
  {
    "slug": "nike-color-hub",
    "title": "Nike Color Hub",
    "blocks": [
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/nike-color-hub/01.webp",
          "width": 1600,
          "height": 900,
          "alt": "Desktop monitor showing the Nike Color Library as a grid of named color swatches, with a search menu open.",
          "animated": false
        }
      },
      {
        "type": "meta",
        "items": [
          {
            "label": "ROLE",
            "value": "Senior Product Designer"
          },
          {
            "label": "TIMELINE",
            "value": "2 Years (2022-2024)"
          },
          {
            "label": "TEAM",
            "value": "2 Designers, 1 PM, 7 engineers"
          },
          {
            "label": "TOOLS",
            "value": "Figma & Miro"
          }
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Overview"
      },
      {
        "type": "paragraph",
        "text": "The Nike ColorHUB is an intuitive color library experience integrated into the Digital Creation Ecosystem that enables designers and developers to access, find, use, and manage Nike Colors and Nike Color Palettes."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "The Challenge"
      },
      {
        "type": "paragraph",
        "text": "Accurate color information is hard to find and manage, causing difficulties for product teams. The scarcity of reliable, usable color data sources, and skepticism towards digital color reproduction, has necessitated reliance on physical tools."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Opportunity"
      },
      {
        "type": "paragraph",
        "text": "By creating a centralized, user-friendly digital color library, we can make accurate color information easier to find and manage. This will reduce reliance on physical tools and increase confidence in digital color reproduction, improving the workflows for product teams."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Approach"
      },
      {
        "type": "list",
        "items": [
          "Research"
        ]
      },
      {
        "type": "paragraph",
        "text": "Focus Areas"
      },
      {
        "type": "paragraph",
        "text": "User Needs"
      },
      {
        "type": "list",
        "items": [
          "Synthesis"
        ]
      },
      {
        "type": "paragraph",
        "text": "Persona"
      },
      {
        "type": "paragraph",
        "text": "User Journey"
      },
      {
        "type": "list",
        "items": [
          "Ideation"
        ]
      },
      {
        "type": "paragraph",
        "text": "Wireframes"
      },
      {
        "type": "paragraph",
        "text": "Information Architecture"
      },
      {
        "type": "paragraph",
        "text": "User Flows"
      },
      {
        "type": "paragraph",
        "text": "Validation"
      },
      {
        "type": "list",
        "items": [
          "Design"
        ]
      },
      {
        "type": "paragraph",
        "text": "High-fidelity Designs"
      },
      {
        "type": "paragraph",
        "text": "Interaction Design"
      },
      {
        "type": "paragraph",
        "text": "Prototyping"
      },
      {
        "type": "paragraph",
        "text": "Validation"
      },
      {
        "type": "list",
        "items": [
          "Evaluation"
        ]
      },
      {
        "type": "paragraph",
        "text": "Usability Testing"
      },
      {
        "type": "paragraph",
        "text": "Feedback & Iteration"
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Research"
      },
      {
        "type": "paragraph",
        "text": "Through interviews, job shadowing, and targeted questions, we gained a comprehensive understanding of the color design and development process, identifying key areas for improvement."
      },
      {
        "type": "paragraph",
        "text": "This research informed the creation of a persona, mapped the process in a journey map, and clarified user needs to guide our solution."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "User Persona"
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/nike-color-hub/02.webp",
          "width": 175,
          "height": 175,
          "alt": "Illustrated portrait of Sam, the color designer persona.",
          "animated": false
        }
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Sam"
      },
      {
        "type": "paragraph",
        "text": "FREE THINKER",
        "kicker": true
      },
      {
        "type": "paragraph",
        "text": "Location",
        "kicker": true
      },
      {
        "type": "paragraph",
        "text": "World Headquarters"
      },
      {
        "type": "paragraph",
        "text": "Role",
        "kicker": true
      },
      {
        "type": "paragraph",
        "text": "Color Designer"
      },
      {
        "type": "paragraph",
        "text": "Tools",
        "kicker": true
      },
      {
        "type": "paragraph",
        "text": "Adobe PDF, PCX, PCM, Excel, Outlook, Powerpoint"
      },
      {
        "type": "paragraph",
        "text": "Collaborators",
        "kicker": true
      },
      {
        "type": "paragraph",
        "text": "Footwear designers, PCC counterparts, Category teammates"
      },
      {
        "type": "paragraph",
        "text": "Motivation",
        "kicker": true
      },
      {
        "type": "list",
        "items": [
          "Storytelling through color",
          "Pioneering color innovation",
          "Fostering creativity in color workflows"
        ]
      },
      {
        "type": "paragraph",
        "text": "Responsibilities",
        "kicker": true
      },
      {
        "type": "list",
        "items": [
          "Stay ahead of color trends",
          "Document and communicate color narratives",
          "Develop seasonal color palettes",
          "Curate and share color inspiration",
          "Tell the seasonal story through color"
        ]
      },
      {
        "type": "paragraph",
        "text": "What's NOT working",
        "kicker": true
      },
      {
        "type": "list",
        "items": [
          "Too many statuses for a single color, causing confusion and inefficiencies",
          "Digital swatches in Miro often don't match the physical counterparts",
          "Physical swatch books are hard to navigate and make finding colors difficult",
          "Long ordering processes make it hard to assess material achievability"
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Sam's Journey"
      },
      {
        "type": "paragraph",
        "text": "Select possible color(s) to palette",
        "kicker": true
      },
      {
        "type": "paragraph",
        "text": "Color designers look at colors that are for a single season, 6 months, and an entire year."
      },
      {
        "type": "paragraph",
        "text": "Review selection with functional color teams",
        "kicker": true
      },
      {
        "type": "paragraph",
        "text": "Based on these feedback sessions, central color will adjust the palette iteratively to make sure it is meeting functional color's needs."
      },
      {
        "type": "paragraph",
        "text": "Compare color with\ndifferent database",
        "kicker": true
      },
      {
        "type": "paragraph",
        "text": "Compare desired colors to existing Nike colors.\n\nIf colors do not already exist in the Nike palette then color designs might explore other color tools such as Coloro."
      },
      {
        "type": "paragraph",
        "text": "Review selection with global material team",
        "kicker": true
      },
      {
        "type": "paragraph",
        "text": "When a Central Color wants a net new color, they collaborate with GLAM.\n\nGLAM coordinates with color vendors and factories to assure achievability and color fastness, per substrate."
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/nike-color-hub/03.webp",
          "width": 1583,
          "height": 194,
          "alt": "A simple journey line with four red points along a gray path.",
          "animated": false
        }
      },
      {
        "type": "paragraph",
        "text": "PAINPOINTS",
        "kicker": true
      },
      {
        "type": "list",
        "items": [
          "A lot of back and forth debate",
          "Searching many databases for colors"
        ]
      },
      {
        "type": "list",
        "items": [
          "A lot of back and forth between groups",
          "Trying to find the right colors to meet each groups needs"
        ]
      },
      {
        "type": "list",
        "items": [
          "Searching in multiple places",
          "Not easy to find existing colors"
        ]
      },
      {
        "type": "list",
        "items": [
          "Waiting for color achievability",
          "Finding alternative colors for specific materials when colors aren't achievable"
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Ideation"
      },
      {
        "type": "paragraph",
        "text": "Through ideation and validation, we were able to define the design requirements, which we then periodically validated with the core user group using various concepts."
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/nike-color-hub/04.webp",
          "width": 1836,
          "height": 653,
          "alt": "Miro board of early Color Hub screen concepts, with collaborator avatars pinned to clusters of frames.",
          "animated": false
        }
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Focus Areas"
      },
      {
        "type": "paragraph",
        "text": "ACCESS COLOR",
        "kicker": true
      },
      {
        "type": "list",
        "items": [
          "Search",
          "Filter & Sort",
          "Grid & List Views",
          "Color Details",
          "Image Color Identifier"
        ]
      },
      {
        "type": "paragraph",
        "text": "UTILIZE COLOR",
        "kicker": true
      },
      {
        "type": "list",
        "items": [
          "Export",
          "Color Chips (png, jpeg)",
          "Adobe Swatch File (ase)",
          "Data Export (csv)"
        ]
      },
      {
        "type": "paragraph",
        "text": "MANAGE COLOR",
        "kicker": true
      },
      {
        "type": "list",
        "items": [
          "Add New Color",
          "Edit Existing Color",
          "Create Palette",
          "Publish Palette"
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "HI-fidelity Designs"
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/nike-color-hub/05.webp",
          "width": 928,
          "height": 676,
          "alt": "Nike Color Hub list view of the color library, with name, status, season, and material achievability.",
          "animated": false
        },
        "label": "ACCESS / LIST & GRID VIEW",
        "caption": "List View Color Library"
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/nike-color-hub/06.webp",
          "width": 928,
          "height": 676,
          "alt": "Nike Color Hub grid view of the color library.",
          "animated": false
        },
        "caption": "Grid View Color Library"
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/nike-color-hub/07.webp",
          "width": 928,
          "height": 676,
          "alt": "Nike Color Hub advanced search in the color library.",
          "animated": false
        },
        "label": "ACCESS / SEARCH",
        "caption": "Advanced Search Color Library"
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/nike-color-hub/08.webp",
          "width": 929,
          "height": 676,
          "alt": "Nike Color Hub image color search.",
          "animated": false
        },
        "caption": "Image Analysis Image Color Search"
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/nike-color-hub/09.webp",
          "width": 928,
          "height": 676,
          "alt": "Nike Color Hub palettes filter in the color library.",
          "animated": false
        },
        "label": "ACCESS / FILTER & SORT",
        "caption": "Palettes Filter Color Library"
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/nike-color-hub/10.webp",
          "width": 325,
          "height": 675,
          "alt": "Nike Color Hub color properties filter.",
          "animated": false
        },
        "caption": "Color Properties Filter"
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/nike-color-hub/11.webp",
          "width": 326,
          "height": 675,
          "alt": "Nike Color Hub achievability filter.",
          "animated": false
        },
        "caption": "Achievability Filter"
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/nike-color-hub/12.webp",
          "width": 326,
          "height": 675,
          "alt": "Nike Color Hub categories sort.",
          "animated": false
        },
        "caption": "Categories Sort"
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/nike-color-hub/13.webp",
          "width": 928,
          "height": 676,
          "alt": "Nike Color Hub color detail card in the color library.",
          "animated": false
        },
        "label": "ACCESS / COLOR DETAILS",
        "caption": "Color Detail Card Color Library"
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/nike-color-hub/14.webp",
          "width": 928,
          "height": 676,
          "alt": "Nike Color Hub color detail page in the color library.",
          "animated": false
        },
        "caption": "Color Detail Page Color Library"
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/nike-color-hub/15.webp",
          "width": 561,
          "height": 743,
          "alt": "Nike Color Hub export modal in the color library.",
          "animated": false
        },
        "label": "UTILIZE / EXPORT",
        "caption": "Export Modal Color Library"
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/nike-color-hub/16.webp",
          "width": 1031,
          "height": 749,
          "alt": "Nike Color Hub export modal, a wider view of the color library export.",
          "animated": false
        },
        "caption": "Export Modal Color Library"
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/nike-color-hub/17.webp",
          "width": 928,
          "height": 676,
          "alt": "Nike Color Hub screen for creating a new color palette.",
          "animated": false
        },
        "label": "MANAGE / CREATE COLOR PALETTE",
        "caption": "Create New Palette Color Palettes"
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/nike-color-hub/18.webp",
          "width": 928,
          "height": 676,
          "alt": "Nike Color Hub side shelf on the color palettes screen.",
          "animated": false
        },
        "caption": "Side Shelf Color Palettes"
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/nike-color-hub/19.webp",
          "width": 928,
          "height": 676,
          "alt": "Nike Color Hub palette detail page.",
          "animated": false
        },
        "label": "MANAGE / PALETTE DETAILS",
        "caption": "Palette Detail Page Color Palettes"
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/nike-color-hub/20.webp",
          "width": 928,
          "height": 676,
          "alt": "Nike Color Hub palette summary.",
          "animated": false
        },
        "caption": "Palette Summary Color Palettes"
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/nike-color-hub/21.webp",
          "width": 928,
          "height": 676,
          "alt": "Nike Color Hub help and support options.",
          "animated": false
        },
        "label": "HELP & SUPPORT",
        "caption": "Options Help & Support Page"
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/nike-color-hub/22.webp",
          "width": 928,
          "height": 676,
          "alt": "Nike Color Hub learning modal, Just Tour It.",
          "animated": false
        },
        "caption": "Learning Modal Just Tour It"
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Impact Metrics"
      },
      {
        "type": "paragraph",
        "text": "We launched our product to streamline how color designers communicate the Spring/Summer 2023 Color Palette. Since then, it has expanded to Footwear and Apparel design and development, simplifying access to color data, increasing confidence, and replacing eight static tools."
      },
      {
        "type": "paragraph",
        "text": "Finding color effort measured"
      },
      {
        "type": "paragraph",
        "text": "0 being no effort, 5 being the most effort"
      },
      {
        "type": "metrics",
        "items": [
          {
            "number": "4.5",
            "label": "PRE-LAUNCH"
          },
          {
            "number": "0.9",
            "label": "POST-LAUNCH"
          }
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "User Testimonials"
      },
      {
        "type": "quote",
        "text": "“Whomever/whatever team is developing this tool is a saint. Centralized, easily browsable color info is a BIG DEAL. Downloading palettes is ANOTHER BIG DEAL. Thank you, thank you, thank you.”",
        "attribution": "Apparel Designer"
      },
      {
        "type": "quote",
        "text": "“ColorHUB is revolutionary. It will be a game changer for how multiple teams share out color palette information.”",
        "attribution": "Sr. Design Director, Color Palette"
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Reflections"
      },
      {
        "type": "paragraph",
        "text": "USER FEEDBACK",
        "kicker": true
      },
      {
        "type": "paragraph",
        "text": "One key takeaway was recognizing the importance of balancing detailed feedback with maintaining a seamless user experience. We discovered that even small adjustments to display settings could greatly impact user satisfaction."
      },
      {
        "type": "paragraph",
        "text": "COLLABORATION",
        "kicker": true
      },
      {
        "type": "paragraph",
        "text": "Regular work sessions with product and engineering teams were crucial in ensuring every step of the design process was technically feasible while aligning with both user and business needs. This collaborative approach enabled us to iterate confidently and make more informed, effective decisions."
      }
    ]
  },
  {
    "slug": "nike-bill-of-materials",
    "title": "Nike Bill of Materials",
    "blocks": [
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/nike-bill-of-materials/01.webp",
          "width": 1600,
          "height": 900,
          "alt": "Desktop monitor showing a jacket tech pack, sample-status tabs, and comments from developers about ordering materials.",
          "animated": false
        }
      },
      {
        "type": "meta",
        "items": [
          {
            "label": "ROLE",
            "value": "Senior Product Designer"
          },
          {
            "label": "TIMELINE",
            "value": "2 months"
          },
          {
            "label": "TEAM",
            "value": "1 Designer, 1 PM"
          },
          {
            "label": "TOOLS",
            "value": "Figma, Miro, Zoom"
          }
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Overview"
      },
      {
        "type": "paragraph",
        "text": "At Nike, physical product developers face the challenge of balancing top-tier material quality with strict cost targets. Leveraging my expertise in UX and product design, I played a key role in designing a tool that would modernize workflows and drive efficiency."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Hypothesis"
      },
      {
        "type": "paragraph",
        "text": "By learning more about the E2E process of apparel product development, we could transform the product development workflow with a connected, automated, and intuitive experience that enables quick, smart decision making to create world class products for consumers."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Research: Understanding the User"
      },
      {
        "type": "heading",
        "level": 3,
        "text": "User Interviews"
      },
      {
        "type": "paragraph",
        "text": "Over a 2-week timeframe, we facilitated 10 1-hour user sessions with AP Product Developers across multiple segment and dimensions in the Asia PCCs to get a better understanding of PPS (Product Process system) and how they’re utilizing the platform."
      },
      {
        "type": "paragraph",
        "text": "10 PDs across multiple dimensions/segments:\n· Basketball (BB) - 2\n· Global Football (GFB) - 2\n· Tennis - 1\n· Golf - 1\n· Jordan Brand - 1\n· M/W/Kids - 3"
      },
      {
        "type": "grid",
        "images": [
          {
            "src": "/images/product-design/nike-bill-of-materials/02.webp",
            "width": 2400,
            "height": 1345,
            "alt": "Research synthesis board of apparel BOM challenges, users, pains, and expectations, with a written list of key takeaways.",
            "animated": false
          },
          {
            "src": "/images/product-design/nike-bill-of-materials/03.webp",
            "width": 1920,
            "height": 1080,
            "alt": "Persona card for Annie, an apparel product developer in Singapore, with what is working and what is not working.",
            "animated": false
          },
          {
            "src": "/images/product-design/nike-bill-of-materials/04.webp",
            "width": 2400,
            "height": 1400,
            "alt": "Flowchart titled Product development workflow, user journey analysis, mapping the apparel BOM process.",
            "animated": false
          }
        ]
      }
    ],
    "lede": "A case-study focused on the apparel side of physical product development."
  },
  {
    "slug": "orange-tours",
    "title": "A website that helps\nadventurers find their trip",
    "blocks": [
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/orange-tours/01.webp",
          "width": 1600,
          "height": 900,
          "alt": "Desktop monitor showing the Orange Tours homepage: a raft in whitewater and the headline River adventures in Oregon and Idaho.",
          "animated": false
        }
      },
      {
        "type": "meta",
        "items": [
          {
            "label": "ROLE",
            "value": "Senior Web Designer"
          },
          {
            "label": "TIMELINE",
            "value": "10 weeks"
          },
          {
            "label": "DELIVERABLES",
            "value": "Site map, wireframes, hi-fi UI"
          },
          {
            "label": "TOOLS",
            "value": "Figma, FigJam, Webflow"
          }
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Impact Metrics"
      },
      {
        "type": "metrics",
        "items": [
          {
            "number": "2 Paths",
            "label": "Browse by destination or by experience"
          },
          {
            "number": "1 catalog",
            "label": "Shared trip inventory across three brands"
          },
          {
            "number": "CTA Boost",
            "label": "Replace with real inquiry / booking lift"
          }
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Overview"
      },
      {
        "type": "paragraph",
        "text": "Orange Torpedo Trips, Briggs Rogue River Trips, and Whitewater Cowboys each had decades of trust on the water, but separate websites that made the full offering hard to see. Visitors bounced between brands, duplicated content, and competing calls to action."
      },
      {
        "type": "paragraph",
        "text": "I owned the web design track end to end: mapping a combined site structure, wireframing the critical discovery and inquiry flows, and delivering high-fidelity designs that preserve each brand’s identity inside one coherent experience."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "The Challenge"
      },
      {
        "type": "heading",
        "level": 2,
        "text": "The problem wasn’t a lack of trips. It was a lack of a mental model. Guests didn’t know whether to search by river, by activity, or by the outfitter name they already trusted."
      },
      {
        "type": "list",
        "items": [
          "Three brand sites with overlapping inventory and no shared navigation",
          "No clear answer to “where do I go?” vs “what do I want to do?”",
          "Weak hierarchy and competing CTAs on marketing pages",
          "Mobile treated as a scaled desktop layout, not a booking path"
        ]
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/orange-tours/02.webp",
          "width": 554,
          "height": 2400,
          "alt": "Full-page screenshot of the Orange Torpedo Trips website, with a rafting hero and a request-information form.",
          "animated": false
        },
        "label": "Orange Torpedo"
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/orange-tours/03.webp",
          "width": 747,
          "height": 2400,
          "alt": "Full-page screenshot of the Briggs Rogue River Fishing website.",
          "animated": false
        },
        "label": "Briggs Rogue River Fishing"
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/orange-tours/04.webp",
          "width": 1019,
          "height": 2400,
          "alt": "Full-page screenshot of the White Water Cowboys website.",
          "animated": false
        },
        "label": "White Water Cowboys"
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Goals & constraints"
      },
      {
        "type": "paragraph",
        "text": "DESIGN GOALS",
        "kicker": true
      },
      {
        "type": "paragraph",
        "text": "Let guests browse by destination or experience without building two catalogs. Keep each heritage brand visible. Make “Find Your Trip” and inquiry the primary actions."
      },
      {
        "type": "paragraph",
        "text": "CONSTRAINTS",
        "kicker": true
      },
      {
        "type": "paragraph",
        "text": "Content lived across three businesses; SEO equity mattered; the site had to feel adventurous without looking reckless — families and first-timers needed trust signals."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Design Process"
      },
      {
        "type": "list",
        "items": [
          "Map the site"
        ]
      },
      {
        "type": "paragraph",
        "text": "Built a combined site map with destination hubs, experience hubs, brand stories, and shared planning resources: one inventory, two entry points."
      },
      {
        "type": "list",
        "items": [
          "Wireframe critical paths"
        ]
      },
      {
        "type": "paragraph",
        "text": "Explored layout and CTA hierarchy for Home, Find Your Trip, Destination, and Trip Detail before committing to visual polish."
      },
      {
        "type": "list",
        "items": [
          "Design & refine hi-fi"
        ]
      },
      {
        "type": "paragraph",
        "text": "Applied a bold outdoor visual system, then refined responsive breakpoints and handoff specs for production."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Information Architecture"
      },
      {
        "type": "paragraph",
        "text": "The site map organizes the business around how guests actually decide: pick a river, or pick an activity. Both paths resolve to the same trip pages, so nothing is built twice. An “Our Brands” section protects legacy equity for returning customers."
      },
      {
        "type": "paragraph",
        "text": "WHERE",
        "kicker": true
      },
      {
        "type": "paragraph",
        "text": "Destinations hub → river pages → rafting, fishing, rentals & shuttles"
      },
      {
        "type": "paragraph",
        "text": "WHAT",
        "kicker": true
      },
      {
        "type": "paragraph",
        "text": "Experiences hub → tours, fishing, rentals, shuttles, group & theme trips"
      },
      {
        "type": "paragraph",
        "text": "WHO",
        "kicker": true
      },
      {
        "type": "paragraph",
        "text": "Our Brands → Orange Torpedo, Briggs, Whitewater Cowboys, combined story"
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/orange-tours/05.webp",
          "width": 2400,
          "height": 978,
          "alt": "Site map for Orange Tours, branching from destinations and experiences into river, activity, and brand pages.",
          "animated": false
        }
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Wireframes"
      },
      {
        "type": "paragraph",
        "text": "Low-fidelity frames locked content priority, scroll rhythm, and conversion moments before color and type entered the conversation. The goal: prove the IA works on the page."
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/orange-tours/06.webp",
          "width": 905,
          "height": 2400,
          "alt": "Low-fidelity wireframe of the Orange Tours home page, with a hero, trip finder, brand snapshot, and featured trips.",
          "animated": false
        },
        "label": "Home - hero, trip finder entry, brand snapshot"
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/orange-tours/07.webp",
          "width": 1440,
          "height": 1583,
          "alt": "Low-fidelity wireframe of Find Your Trip, with filters for river, activity, and length.",
          "animated": false
        },
        "label": "Find Your Trip - filters for river, activity, length"
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/orange-tours/08.webp",
          "width": 1440,
          "height": 2360,
          "alt": "Low-fidelity wireframe of a destination page showing the services available on one river.",
          "animated": false
        },
        "label": "Destination - services available on one river"
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/orange-tours/09.webp",
          "width": 1440,
          "height": 1370,
          "alt": "Low-fidelity wireframe of a trip detail page with itinerary, trust signals, and a primary call to action.",
          "animated": false
        },
        "label": "Trip detail - itinerary, trust, primary CTA"
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Visual Direction"
      },
      {
        "type": "grid",
        "images": [
          {
            "src": "/images/product-design/orange-tours/10.webp",
            "width": 640,
            "height": 500,
            "alt": "Orange Tours color system: signal orange, deep current, rapids blue, foam, and charcoal.",
            "animated": false
          },
          {
            "src": "/images/product-design/orange-tours/11.webp",
            "width": 644,
            "height": 500,
            "alt": "Orange Tours typography specimen set in Barlow Condensed Bold and DM Sans, with the line Run it. Rain or shine.",
            "animated": false
          }
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Hi-fidelity Designs"
      },
      {
        "type": "paragraph",
        "text": "Final screens translate the wireframes into a polished marketing experience: editorial hero imagery, scannable trip cards, and a persistent path to inquire or book."
      },
      {
        "type": "paragraph",
        "text": "Clearer IA"
      },
      {
        "type": "paragraph",
        "text": "Dual browse paths without duplicate content or dead ends."
      },
      {
        "type": "paragraph",
        "text": "Stronger hierarchy"
      },
      {
        "type": "paragraph",
        "text": "One primary action per view; secondary links stay supporting."
      },
      {
        "type": "paragraph",
        "text": "Conversion patterns"
      },
      {
        "type": "paragraph",
        "text": "Trip finder, destination hubs, and detail pages share CTA logic."
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/orange-tours/12.webp",
          "width": 427,
          "height": 2400,
          "alt": "High-fidelity Orange Tours home page, with a rafting hero, trip finder, and destination cards.",
          "animated": false
        },
        "label": "Home - hero, trip finder entry, brand snapshot"
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/orange-tours/13.webp",
          "width": 1440,
          "height": 2313,
          "alt": "High-fidelity Find Your Trip page with filters for river, activity, and length.",
          "animated": false
        },
        "label": "Find Your Trip - filters for river, activity, length"
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/orange-tours/14.webp",
          "width": 665,
          "height": 2400,
          "alt": "High-fidelity destination page showing the services available on one river.",
          "animated": false
        },
        "label": "Destination - services available on one river"
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/orange-tours/15.webp",
          "width": 503,
          "height": 2400,
          "alt": "High-fidelity trip detail page with itinerary, trust signals, and a primary call to action.",
          "animated": false
        },
        "label": "Trip detail - itinerary, trust, primary CTA"
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Results"
      },
      {
        "type": "paragraph",
        "text": "— Lift in trip inquiry / booking rate"
      },
      {
        "type": "paragraph",
        "text": "— Drop in bounce on destination pages"
      },
      {
        "type": "paragraph",
        "text": "— Fewer “which brand do I book with?” support questions"
      },
      {
        "type": "paragraph",
        "text": "— Client feedback or NPS after launch"
      },
      {
        "type": "heading",
        "level": 2,
        "text": "What I learned"
      },
      {
        "type": "paragraph",
        "text": "Merging brands on the web is an IA problem before it’s a visual one. Once the dual browse model clicked, every page pattern got simpler — and the hi-fi work could focus on trust and energy instead of fighting structure."
      },
      {
        "type": "paragraph",
        "text": "Next, I’d pressure-test Find Your Trip with real guest interviews and tighten SEO landing templates for each river and activity pair."
      }
    ],
    "lede": "Three heritage river brands needed one digital front door. I designed the information architecture, wireframed the booking paths, and crafted high-fidelity pages that make booking a river trip feel clear, whether you start by river or by activity."
  },
  {
    "slug": "quality-chain-corp",
    "title": "Website Refresh & Optimization",
    "blocks": [
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/quality-chain-corp/01.webp",
          "width": 1600,
          "height": 900,
          "alt": "Desktop monitor showing the Quality Chain Corp homepage, with a Chain Finder panel over a mountain photograph.",
          "animated": false
        }
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Process Highlights"
      },
      {
        "type": "meta",
        "items": [
          {
            "label": "Role",
            "value": "UX/UI Designer"
          },
          {
            "label": "Timeline",
            "value": "6 weeks"
          },
          {
            "label": "Responsibilities",
            "value": "Workshop\nHeuristic Evaluation\nCognitive Walkthrough\nSite Map\nPage Direction"
          },
          {
            "label": "Tools",
            "value": "Figma\nMiro\nSlack"
          }
        ]
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/quality-chain-corp/02.webp",
          "width": 1051,
          "height": 561,
          "alt": "Double diamond diagram: discover and define on the left, develop and deliver on the right.",
          "animated": false
        }
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Discovery & Definition"
      },
      {
        "type": "paragraph",
        "text": "To get a better understanding and direction for the objectives we needed to deliver, I led the following:\n· A collaborative workshop with the partner to determine their State of the Union, Brand Vision, perceived successes and failures, and understanding of target users\n· Heuristic evaluation of their current website\n· Cognitive walkthrough of their \"Find Your Chain\" tool"
      },
      {
        "type": "grid",
        "images": [
          {
            "src": "/images/product-design/quality-chain-corp/03.webp",
            "width": 2400,
            "height": 1349,
            "alt": "Workshop boards for Quality Chain: state of the union, brand vision, success and failure, and empathy maps for D2C and B2B.",
            "animated": false
          },
          {
            "src": "/images/product-design/quality-chain-corp/04.webp",
            "width": 2400,
            "height": 1349,
            "alt": "Annotated screenshot of the previous Quality Chain homepage, calling out dated navigation, weak hierarchy, and no clear call to action.",
            "animated": false
          }
        ]
      },
      {
        "type": "paragraph",
        "text": "From these findings, the following objectives were defined:\n· Provide a lean visual direction via a homepage design to be applied across subsequent pages\n· Increase aesthetic quality of the UI, make site fluid and responsive, increase imagery flexibility\n· Improve usability of navigation & search\n· Optimize their catalog and chain finder tool\n\nOnce I had a good understanding of the focus and intentions of the partner, we started on the designs for the site."
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Sitemap and Page Direction"
      },
      {
        "type": "paragraph",
        "text": "Ultimately what I heard was that the partner wanted a modernized website that was cohesive and easy to navigate. First, I created a sitemap that would be most efficient for the user, while also touching on the goals of the brand."
      },
      {
        "type": "grid",
        "images": [
          {
            "src": "/images/product-design/quality-chain-corp/05.webp",
            "width": 2400,
            "height": 1349,
            "alt": "Sitemap for Quality Chain, from the homepage into tire chains, cargo control, Easy Sox, about, and blog.",
            "animated": false
          },
          {
            "src": "/images/product-design/quality-chain-corp/06.webp",
            "width": 1940,
            "height": 2400,
            "alt": "Annotated revised Quality Chain homepage, with the Chain Finder, product galleries, and notes on navigation, contrast, and spacing.",
            "animated": false
          }
        ]
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Design Handoff"
      },
      {
        "type": "paragraph",
        "text": "Once the designs were finalized, I initiated a design handoff where we provided all the design materials to the development team. This is about an hour long meeting where we go over all the material and answer any questions. Part of my role while the product was being built was to provide creative consultation and ensure that the finished product stays true to the design.\n\nAfter the product has been built and delivered securely to the partner, we'll continue to monitor website performance, leaving the opportunity open for reiterations. Once a project is all done, we as a team will meet to reflect on the process and discuss what we could've done better in efforts to streamline efficiency."
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Reflection"
      },
      {
        "type": "paragraph",
        "text": "This project was an overall success. The designs had received a first-round approval (there was an allotted two rounds for this project) and the clients were really happy about the outcome.\n\nWhat I learned:\n· How to navigate swirl in partner conversations by providing adequate research and being confident in presenting findings\n· Approaching \"gap\" issues in design to dev delivery by through thoughtful and collaborative conversations"
      }
    ],
    "lede": "Quality Chain Corp. is a popular nation-wide manufacturer of tire chains. They are primarily B2B but offer direct-to-consumers as well. In 2021, we were approached by QCC to give their website a more contemporary makeover. As the lead designer, I oversaw the process from the initial scope of work, to estimation, to design, and to delivery.\n\nFor this project, we used the double diamond approach with an aim to identify the goals of the brand and pain points for users."
  },
  {
    "slug": "checkout",
    "title": "Check Out Shop & Go",
    "blocks": [
      {
        "type": "heading",
        "level": 2,
        "text": "Research"
      },
      {
        "type": "paragraph",
        "text": "Prior to ideation, I wanted to understand current consumer behaviors which have evolved even more recently due to the recent COVID-19 pandemic. For the first time in a generation, Americans began spending more money at the supermarket rather than dining out. We’ve seen a shift in purchasing goods online, but consumers can’t get the same experience choosing goods in person, I.e. choosing your own produce, feeling fabrics, trying on clothes, etc.To explore this further, I created a simple 5 minute survey to identify challenges and define opportunities that a digital tool could help solve. The survey was public and was distributed among friends and family, and then forwarded to their acquaintances.\n\nThe purpose of the survey was to determine three things related to consumer behavior to inform the design of the digital tool:\n\n1. How often people went shopping at brick-and-mortar institutions, whether it’s for food, supplies or even clothes.\n2. What features could enhance a shopping experience.\n3. What are some overall frustrations during a typical shopping experience."
      },
      {
        "type": "grid",
        "images": [
          {
            "src": "/images/product-design/checkout/01.webp",
            "width": 1080,
            "height": 928,
            "alt": "Six survey pie charts about shopping habits, including age, list-making, and how often people go to the store.",
            "animated": false
          },
          {
            "src": "/images/product-design/checkout/02.webp",
            "width": 1080,
            "height": 928,
            "alt": "Survey results about coupons, cashier versus self-checkout, what takes the most time at the market, and written frustrations.",
            "animated": false
          }
        ]
      },
      {
        "type": "paragraph",
        "text": "Based on the research and survey results, I started brainstorming solutions and created the affinity map below. I also created personas to simulate the opportunities and objectives of potential users. Using personas allowed me to think of the tool's usability and effectiveness from an unbiased perspective."
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/checkout/03.webp",
          "width": 1080,
          "height": 835,
          "alt": "CheckOut personas for Digby Haas, Kadeem Pollar, and Haniya Nelson, with frustrations and opportunities.",
          "animated": false
        }
      },
      {
        "type": "paragraph",
        "text": "From there I started to think about the overall flow of the tool. What would be the most useful functions? How can we make those functions accessible using the least amount of steps possible? With those questions in mind, I started working on a flow map."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Ideation"
      },
      {
        "type": "paragraph",
        "text": "Based on the research and survey results, I started brainstorming solutions and created the affinity map below. I also created personas to simulate the opportunities and objectives of potential users. Using personas allowed me to think of the tool's usability and effectiveness from an unbiased perspective."
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/checkout/04.webp",
          "width": 1080,
          "height": 835,
          "alt": "CheckOut flow map from splash and sign-in through the scanner, cart, product page, and payment confirmation.",
          "animated": false
        }
      },
      {
        "type": "paragraph",
        "text": "CheckOut was conceived with the intention of making checking out a much speedier process. The primary function included the ability to scan a barcode or even potentially, the product itself. To do that, a mobile device's camera had to be easily accessible. This became the foundation of the home screen. From there, users would also be able to access other menus such as their profile, grocery list, and cart to check out.\n\nThe search bar also needed to be easily accessible, where people can look up an item, its inventory, location, and other details.\n\nI also wanted to include the feature of creating a list, where users can preemptively plan their trip to the store, ideally saving even more time for the user/consumer.\n\nBecause the tool would use contactless payment, it was important make sure the user would be able to access their digital wallet. By giving them access to the payment options already on their phone, the user would save time in having to set up a new option entirely.\n\nTo encourage using the app more, a point system similar to credit card systems could be added, which users could eventually redeem for coupons and credits.\n\nWhile prototyping, the payment total was shown after selecting checkout. I decided to add the payment total to the cart, so that the user can keep a running track of their total and points before concluding their shopping experience."
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Prototyping"
      },
      {
        "type": "image",
        "image": {
          "src": "/images/product-design/checkout/05.webp",
          "width": 1080,
          "height": 810,
          "alt": "Hand-drawn wireframes of CheckOut screens, including sign up, scan, cart, payment, and confirmation.",
          "animated": false
        }
      },
      {
        "type": "paragraph",
        "text": "I then reproduced the wireframes in a digital format using Adobe Xd. This allowed me to further test the flow of the tool, get a better feel of button and text sized, and explore extending formats such as overlays and transitions.\n\nChanges after testing:\nthe payment total was shown after selecting checkout. I decided to move the payment total to the cart, so that the user can keep a running track of their total. To encourage using the app more, I also decided to add some gamification adding a point system similar to credit cards. Users could accumulate points based on purchases and redeem them for coupons or credit."
      },
      {
        "type": "grid",
        "images": [
          {
            "src": "/images/product-design/checkout/06.webp",
            "width": 2330,
            "height": 1516,
            "alt": "Digital wireframes of the CheckOut app, from splash and sign up through scanner, cart, and payment.",
            "animated": false
          },
          {
            "src": "/images/product-design/checkout/07.webp",
            "width": 1080,
            "height": 705,
            "alt": "High-fidelity CheckOut screens in navy, white, and gold, including a banana product page and a payment total.",
            "animated": false
          }
        ]
      },
      {
        "type": "paragraph",
        "text": "The app has to be catered to a wide range of users, so accessibility is a priority. High contrasting colors, clean interfaces, and easy navigation. For the final prototype, I wanted to make sure that the branding was unique, minimal, clean, friendly, playful, fresh, natural, organic, earthy. The palette consists of a muted blue-green, with a secondary color of grey, tied up with a bold, golden-yellow accent color."
      }
    ],
    "lede": "Whether it’s to get groceries, supplies, or consumer goods, nothing beats taking a trip to the store when it comes to shopping. Being able to use your senses to check out what you're buying before you even purchase is what differentiates itself from the online experience. It's something that cannot be easily replicated. Although shopping in person does have its advantages, dreaded lines and crowds tend to be inevitable. Even with the development of self-checkout machines, customers can find themselves in a recurring, perpetual bottleneck, preventing them from purchasing the products they need. Some estimates state that Americans spend 37 billion hours per year waiting in lines.\n\nSo how could we enhance the in-person shopping experience without sacrificing efficiency?\n\nBy eliminating unnecessary queues, such as lines to check out, helping locate items, and providing an effortless checkout process.\n\nCheckOut is a digital system and tool that aims to do just that. Redefine in-person shopping by allowing users to quickly and easily pay for groceries and items without the need of a cashier.\n\nCustomers can walk into a store, scan an item’s barcode using the camera on their phone, add the item to their cart, and simply check out using a digital wallet. Customers/users could have the experience of shopping in person with the speed and efficiency of checking out online.\n\n81% of Americans who go to the store to buy groceries have a mobile smart device, particularly users from the X, Y (Millennials), and Z generations. These generations are tech-savvy and always on the go. Chances are, anyone who goes to the store to purchase something will have a mobile device. Some will more than likely keep a reminder list of items to buy, in a memo document on their phone. In the past 50 years though, we’ve only seen a relatively small change in shopping behavior. It wasn't until recently where we've seen changes in behavior with the advancement in technology. Even with the onset of the recent COVID-19 pandemic, consumers have been shopping differently. Contactless shopping has been in demand more than ever and that presents an opportunity for this tool."
  },
  {
    "slug": "klaver-mobile-banking",
    "title": "Klaver Mobile Banking",
    "blocks": [
      {
        "type": "grid",
        "images": [
          {
            "src": "/images/product-design/klaver-mobile-banking/01.webp",
            "width": 2400,
            "height": 1855,
            "alt": "Klaver personas for Jennifer Frances, Joy Fernandez-Garcia, and Scott Walsh, with frustrations and opportunities.",
            "animated": false
          },
          {
            "src": "/images/product-design/klaver-mobile-banking/02.webp",
            "width": 2400,
            "height": 1855,
            "alt": "Klaver user flow from splash and sign up into accounts, transfers, budgeting, and investments.",
            "animated": false
          }
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Ideation"
      },
      {
        "type": "paragraph",
        "text": "Based on the research and survey results, I started brainstorming solutions and created the affinity map below. I also created personas to simulate the opportunities and objectives of potential users. Using personas allowed me to think of the tool's usability and effectiveness from an unbiased perspective."
      },
      {
        "type": "grid",
        "images": [
          {
            "src": "/images/product-design/klaver-mobile-banking/03.webp",
            "width": 1071,
            "height": 2400,
            "alt": "Klaver brand board: clover logo, color palette, patterns, and the typefaces Montserrat and Work Sans.",
            "animated": false
          },
          {
            "src": "/images/product-design/klaver-mobile-banking/04.webp",
            "width": 1366,
            "height": 768,
            "alt": "Klaver phone screens for accounts, budgeting, and investments, in purple with teal accents.",
            "animated": false
          }
        ]
      },
      {
        "type": "heading",
        "level": 2,
        "text": "Prototype"
      },
      {
        "type": "paragraph",
        "text": "After the developing a good user flow on paper, I created wireframes in Adobe XD to test the overall navigation. I finally settled on the interface below and added branding elements as a final touch. The resulting prototype can be found below. It's fully interactive, so check it out"
      },
      {
        "type": "video",
        "vimeoId": "700076335",
        "title": "Interactive prototype of Klaver Mobile Banking"
      }
    ],
    "lede": "Klaver is a new German bank that wants to break through the frontiers of online banking. Unlike the traditional, rigid old banks, this is the bank for Millennials, for young professional and for social savvy and tech savvy entrepreneurs. Its goal is to go beyond borders, with a worldwide service that can handle almost any currency.\n\nOn the forefront for the future of banking, Klaver has the capability to provide banking that is accessible to all currencies without the use of an exchange market. This reduces the costs associated with exchange rates and interest fees.\n\nA german word for clover – this is a bank that will bring you good luck in all of your endeavors. It’s a bank that works to help you invest your money in the right places, to make smart decisions about your savings and to achieve big milestones."
  }
];

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((study) => study.slug === slug);
}
