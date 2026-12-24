import { AVATAR } from "content/site";

export type HistoryItem = {
  title: string;
  place: string;
  period: string;
  // Makes `place` an outbound link, and goes into the JSON-LD organisation.
  url?: string;
  // Feeds `worksFor` in the home page JSON-LD.
  current?: boolean;
};

export const homeSeo = {
  title: "Freelance Web Developer Bali | Surya Wiguna",
  description:
    "Freelance web developer in Bali building fast marketing sites and Shopify stores for villas, cafes and small brands. No agency layers. Let's talk.",
  ogImage: AVATAR.src,
};

export const hero = {
  image: AVATAR,
  identity: "Surya Wiguna",
  headline: "A Bali web developer for small businesses and independent brands.",
  description:
    "I design and build marketing sites and Shopify stores, from the first layout through launch.",
  status: "Available for new projects",
};

export const worksTitle = "Client work";

// Name of the portfolio ItemList in the home page JSON-LD.
export const worksListName = "My Portfolio - Web Development Projects";

export const experiences = {
  title: "Experience",
  items: [
    {
      title: "Web Developer",
      place: "igloo",
      url: "https://www.igloohome.co/",
      period: "2021 - now",
      current: true,
    },
    {
      title: "Software QA",
      place: "igloo",
      url: "https://www.igloohome.co/",
      period: "2020 - 2021",
    },
    { title: "Backend Developer", place: "BTW Edutech", period: "2020 - 2021" },
  ] satisfies HistoryItem[],
};

export const education = {
  title: "Education",
  items: [
    { title: "Graduated", place: "ITB Stikom Bali", period: "2015 - 2019" },
  ] satisfies HistoryItem[],
};

export const skills = {
  title: "Tools",
  items: [
    "Next.js",
    "Shopify",
    "Figma",
    "Digital Marketing",
    "SEO & AI optimization",
  ],
};
