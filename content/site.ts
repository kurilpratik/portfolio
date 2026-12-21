export type Role = "square" | "leaf" | "ring";

export type Social = "GitHub" | "LinkedIn" | "X";

export const site = {
  name: "Pratik Kuril",
  url: "https://pratikkuril.xyz",
  description:
    "Pratik Kuril designs and builds products, and speaks up for sustainability. CTO at Jaide Ecotech.",
  email: "pratikkurilworks@gmail.com",
  /** Username; the contributions graph on the homepage is read from this profile. */
  github: "kurilpratik",
  socials: [
    { label: "GitHub", url: "https://github.com/kurilpratik" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/kurilpratik/" },
    { label: "X", url: "https://x.com/KurilPratik" },
  ] satisfies { label: Social; url: string }[],
};

export const roles: { kind: Role; label: string; line: string }[] = [
  {
    kind: "square",
    label: "Design Engineer",
    line: "In this one I design in the browser and build what I draw, down to the database behind it.",
  },
  {
    kind: "leaf",
    label: "Sustainability Advocate",
    line: "In this one I speak up for sustainability, and build the tools that make it practical.",
  },
  {
    kind: "ring",
    label: "Product Thinker",
    line: "In this one I ask what a thing is for before deciding what it looks like.",
  },
];

export type Job = {
  name: string;
  url: string;
  /** The company's favicon, in public/logos. */
  logo: string;
  title: string;
  /** Shown under the title, e.g. "2025 to Present". */
  period: string;
  about: string;
  lines: string[];
};

// Each TODO marks a detail the design left in brackets.
export const jobs: Job[] = [
  {
    name: "Jaide Ecotech",
    url: "https://jaideecotech.com",
    logo: "/logos/jaide.svg",
    title: "CTO",
    period: "Dec 2026 to Present",
    about:
      "I design and build websites, tools, dashboards and automations for our clients.",
    lines: [
      // TODO: one thing you shipped.
      "Design and build our products, from first sketch to working code.",
      // TODO: a launch or campaign.
      "Work on the marketing: what we say, and who we say it to.",
      // TODO: a decision you made.
      "Help run the business, and decide what is worth making next.",
    ],
  },
  {
    name: "Urimpact",
    url: "https://urimpact.sa",
    logo: "/logos/urimpact.ico",
    title: "Developer & Sustainability Advocate",
    period: "Aug 2026 to Present",
    about:
      "A platform in Saudi Arabia that helps organisations measure their emissions, report on them, and bring them down.",
    lines: [
      // TODO: one thing you shipped.
      "Design and build the product around sustainability data.",
      // TODO: a talk, webinar or campaign.
      "Advocate for sustainability, inside the product and outside it.",
      // TODO: a decision you made.
      "Turn dense reporting standards into something a busy team can finish.",
    ],
  },
  {
    name: "HerHaq",
    logo: "/logos/herhaq.png",
    url: "https://herhaq.com",
    title: "Tech Lead",
    period: "2022 to Present",
    about:
      "A women’s rights organisation in India, working through research, advocacy and fieldwork.",
    lines: [
      "Built the website and the donation system behind it, from payment to database record.",
      "Give the research and fieldwork a home where people can find it and read it.",
      "Keep giving simple: pick an amount, fill in one form, done.",
    ],
  },
];
