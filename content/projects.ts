import type { StaticImageData } from "next/image";
import eastboundHome from "@/public/projects/eastbound-home.webp";
import eastboundMobile from "@/public/projects/eastbound-mobile.webp";
import hirewiseJobs from "@/public/projects/hirewise-jobs.webp";
import hirewiseLanding from "@/public/projects/hirewise-landing.webp";
import someofritiHome from "@/public/projects/someofriti-home.webp";
import someofritiMobile from "@/public/projects/someofriti-mobile.webp";
import vrCalculator from "@/public/projects/vr-wealth-calculator.webp";
import vrHome from "@/public/projects/vr-wealth-home.webp";
import vrServices from "@/public/projects/vr-wealth-services.webp";

export type Shot = { src: StaticImageData; alt: string; caption?: string };

export type Project = {
  /** The page address: /projects/<slug>. */
  slug: string;
  name: string;
  /** Short line for the homepage list. */
  about: string;
  /** Opening line on the project's own page. */
  lead: string;
  year: string;
  builtWith: string;
  url?: string;
  cover?: Shot;
  /** `phone` sits beside the text, `image` runs wide underneath it. */
  sections?: { title: string; text: string; phone?: Shot; image?: Shot }[];
};

// In homepage order; the first one is featured, so give it a `cover`. Each page links to the next one in this list.
export const projects: Project[] = [
  {
    slug: "hirewise",
    name: "Hirewise",
    about: "Ranks resumes and shows its reasons",
    lead: "Post a job, upload a stack of resumes, and get a ranked shortlist with the reasoning shown.",
    year: "2025",
    builtWith: "React, Node.js, MongoDB, BullMQ, OpenRouter",
    url: "https://hirewise-d08e.onrender.com/",
    cover: {
      src: hirewiseJobs,
      alt: "A job page in Hirewise: seven ranked candidates, with the top match open beside the table",
      caption: "Candidates shown are sample data.",
    },
    sections: [
      {
        title: "Every score shows its evidence",
        text: "The preview beside the table lists why a candidate fits, which skills matched and which are missing. Nobody has to trust a bare number.",
      },
      {
        title: "A landing page that gets to the point",
        text: "The headline names the chore it removes. Sample resumes slide past underneath, so you know what goes in before you read how it works.",
        image: {
          src: hirewiseLanding,
          alt: "The Hirewise landing page, headed Stop Reading Resumes. Start Finding Talent.",
        },
      },
    ],
  },
  {
    slug: "eastbound",
    name: "Eastbound",
    about: "Website for a travel company",
    lead: "Every destination, experience and service, laid out for the travel trade.",
    year: "2026",
    builtWith: "Next.js, Drizzle, Neon, Mux",
    cover: {
      src: eastboundHome,
      alt: "The Eastbound homepage: a boat heading down a palm-lined backwater",
    },
    sections: [
      {
        title: "The same trips on a phone",
        text: "Each journey gets one photograph and a short title, stacked in a single column. The partner and event links stay in the header.",
        phone: { src: eastboundMobile, alt: "Eastbound’s list of journeys on a phone" },
      },
    ],
  },
  {
    slug: "someofriti",
    name: "someofriti",
    about: "A designer’s portfolio on a black page",
    lead: "A designer’s portfolio on a black page, so the work brings all the colour.",
    year: "2026",
    builtWith: "Next.js, Sanity, Motion",
    cover: {
      src: someofritiHome,
      alt: "The someofriti homepage: a short introduction above a grid of colourful projects",
    },
    sections: [
      {
        title: "The grid holds on a phone",
        text: "Projects keep their mix of small and wide tiles on a narrow screen, and the menu folds away to make room for them.",
        phone: { src: someofritiMobile, alt: "The someofriti project grid on a phone" },
      },
    ],
  },
  {
    slug: "vr-wealth",
    name: "VR Wealth",
    about: "Homepage redesign for a finance firm",
    lead: "Family, business and investments, drawn as three sides of one firm.",
    year: "2026",
    builtWith: "Next.js, TypeScript, Tailwind CSS, Motion",
    cover: {
      src: vrHome,
      alt: "The VR Wealth homepage, with photographs of family, business and investments on three faces of a cube",
      caption: "Homepage redesign, shown as designed.",
    },
    sections: [
      {
        title: "Five services, one open at a time",
        text: "Each service is a panel in a shade of the logo’s violet. One opens with a photograph while the rest stay in view.",
        image: {
          src: vrServices,
          alt: "Five service panels side by side, with financial planning open",
        },
      },
      {
        title: "A calculator you read like a sentence",
        text: "Fill in the blanks and the sentence finishes itself. The note underneath says plainly what the number leaves out.",
        image: {
          src: vrCalculator,
          alt: "A savings calculator written as a sentence, with the monthly amount underneath",
        },
      },
    ],
  },
  {
    // TODO: add a screenshot, and what the organisation does.
    slug: "the-family-tree",
    name: "The Family Tree",
    about: "Organisation website",
    lead: "A website for an organisation, built with Astro.",
    year: "2023",
    builtWith: "Astro",
  },
  {
    // TODO: add a screenshot of a scan and its suggested fix.
    slug: "airia",
    name: "Airia",
    about: "Finds and fixes accessibility issues in code",
    lead: "Finds accessibility problems in your markup and writes the ARIA fix.",
    year: "2025",
    builtWith: "Next.js, Tailwind CSS, OpenRouter",
    url: "https://github.com/kurilpratik/airia",
    sections: [
      {
        title: "Scan, read, rewrite",
        text: "Airia scans the source, uses a language model to work out what each piece of code is for, then suggests a version with the right ARIA in place. I built it at Hack For Impact 2025, IIIT Delhi.",
      },
    ],
  },
  {
    // TODO: add a before and after.
    slug: "clarity-ai",
    name: "Clarity AI",
    about: "Cleans up mirror selfies",
    lead: "Cleans up mirror selfies, with a slider to compare before and after.",
    year: "2025",
    builtWith: "React, Gemini",
  },
];
