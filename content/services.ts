// What I sell, in one place. Both the home page's short cards and the
// /services page's detailed offers read from here, so they cannot drift apart.

import { AVATAR } from "content/site";

export type Offer = {
  // Also the value submitted by the contact form's project-type select, and
  // the fragment the home page cards link to on /services.
  slug: "marketing-site" | "shopify" | "migration" | "aeo";
  title: string;
  // Home page card: one short sentence.
  cardBlurb: string;
  // /services: one paragraph per entry.
  detail: string[];
  // Feeds the OfferCatalog on the ProfessionalService node. Broader than
  // `title`: it is the category, not the product name.
  serviceType: string;
};

export type Step = { title: string; line: string };
export type Sector = { name: string; blurb: string };
export type Faq = {
  q: string;
  a: string;
  link?: { href: string; label: string };
};

// Looked up in `visibleProjects` by title, so these must match
// content/projects.ts exactly (including the macron in "Vāyu").
export type CaseStudy = {
  projectTitle: string;
  // Shown instead of the project's name. The image and live link are dropped
  // too, since both give the client away.
  anonymousTitle?: string;
  problem: string;
  built: string;
  result: string;
};

// The strongest commercial-intent post on the site. Named here so the home
// page, /services, and the blog CTA all point at the same slug.
export const CHOOSE_DEVELOPER_POST = "/blog/how-to-choose-web-developer-bali";

export const OFFERS = [
  {
    slug: "marketing-site",
    title: "Marketing site",
    cardBlurb:
      "A focused website that explains your offer and turns visits into enquiries.",
    detail: [
      "A fast, mobile-friendly site that explains your business and turns visitors into enquiries. I plan the structure, design the pages, build them in Next.js, and handle forms and essential SEO.",
    ],
    serviceType: "Web Development",
  },
  {
    slug: "shopify",
    title: "Shopify storefront",
    cardBlurb:
      "A branded Shopify store with products, payments, and shipping ready to sell.",
    detail: [
      "A new Shopify store or a thoughtful redesign of an existing one. I customise the theme around your brand and set up the product, collection, cart, payment, and shipping experience.",
    ],
    serviceType: "E-commerce Development",
  },
  {
    slug: "migration",
    title: "Rebuild or migration",
    cardBlurb:
      "A faster, easier-to-manage rebuild that preserves your content and search traffic.",
    detail: [
      "A modern rebuild for a slow, dated, or difficult-to-update site. I move the content, preserve URLs and redirects, and rebuild it without throwing away the search traffic you already earn.",
    ],
    serviceType: "Web Development",
  },
  {
    slug: "aeo",
    title: "AI search visibility (AEO)",
    cardBlurb:
      "Help ChatGPT, Google AI, and similar tools find, understand, and mention your business.",
    detail: [
      "Answer engine optimization (AEO) helps your business show up in AI answers like ChatGPT and Google AI. I check how you show up now, fix what is unclear or blocked on your site, add structured data, and tell you what to work on next. Nobody can promise a spot in an AI answer, but a clear site improves your chances.",
    ],
    serviceType: "Answer Engine Optimization",
  },
] satisfies Offer[];

export const PROCESS = {
  title: "How it works",
  timeline:
    "The timeline is set per project and arrives by email with the price, before any work starts.",
  steps: [
    {
      title: "Email",
      line: "You email me the goal; I reply with the scope, price, and timeline.",
    },
    {
      title: "Design",
      line: "You review the layout before development starts.",
    },
    {
      title: "Build",
      line: "I build the site and share a live preview.",
    },
    {
      title: "Launch",
      line: "We publish it, and I show you how to update it.",
    },
  ] satisfies Step[],
};

// The Bali half of the audience. These three sectors stay open to foreign
// investment after the 2026 PT PMA restrictions, so they are where the local
// budget actually is.
export const SECTORS = {
  title: "Who I work with",
  intro: "I work remotely and with Bali businesses, especially these sectors.",
  items: [
    {
      name: "Villas and accommodation",
      blurb:
        "Fast, photo-led sites designed to win more direct enquiries and bookings.",
    },
    {
      name: "Cafes and restaurants",
      blurb:
        "Menus, hours, maps, and reservations that load quickly on mobile.",
    },
    {
      name: "Wellness and yoga studios",
      blurb:
        "Schedules, teacher profiles, retreat pages, and simple booking journeys.",
    },
  ] satisfies Sector[],
};

export const CASE_STUDIES = {
  title: "A couple of examples",
  items: [
    {
      projectTitle: "Vāyu",
      anonymousTitle: "Shopify store for a hair care brand",
      problem:
        "A new hair care brand needed an online store that felt like its own, not like a stock theme.",
      built:
        "A customised Shopify store, with a short menu and a home page that leads with the product.",
      result:
        "Shoppers see the main benefits on the home page and can go to the product from the first screen.",
    },
    {
      projectTitle: "Stryv - About us",
      anonymousTitle: "Brand story page on Shopify",
      problem:
        "A brand had its design system ready in Figma and needed an About page on its Shopify store to match.",
      built:
        "A Shopify About page built in PageFly, following the Figma design system.",
      result:
        "The brand story sits inside the store in the brand's own style, and can be edited in a visual page builder.",
    },
  ] satisfies CaseStudy[],
};

export const FAQS = {
  title: "Questions I get asked",
  items: [
    {
      q: "What does a site cost?",
      a: "It depends on the scope and whether you are selling online. You receive a fixed price after the first email and before committing, with no surprise billing.",
    },
    {
      q: "How long does it take?",
      a: "It depends on the size of the site and how quickly your content is ready. You get the timeline by email, alongside the price, before you commit.",
      link: {
        href: CHOOSE_DEVELOPER_POST,
        label: "More on spotting unrealistic timelines",
      },
    },
    {
      q: "Can you work with me if I am not in Bali?",
      a: "Yes. I work with remote clients through email and a shared preview link, so time differences rarely get in the way.",
    },
    {
      q: "What happens after launch?",
      a: "You own the domain, hosting, code, and content. I show you how to edit the site, and you can manage it yourself or retain me for support. There is no lock-in.",
    },
  ] satisfies Faq[],
};

export const servicesSeo = {
  title: "Web Development Services in Bali | Surya Wiguna",
  description:
    "Freelance web developer in Bali. Marketing sites, Shopify stores, rebuilds, and AEO to help your business show up in AI answers like ChatGPT.",
  ogImage: AVATAR.src,
};

export const servicesPage = {
  h1: "Web developer in Bali for small businesses and founders",
  intro: [
    "I build fast marketing sites and Shopify stores for businesses in Bali and founders working remotely, from strategy and design through launch. I also help them show up in AI answers like ChatGPT and Google AI.",
  ],
  // The contact form at the foot of /services.
  contactHeading: "Tell me about your project",
  contactIntro:
    "Fill this in and I will come back to you with a price and a timeline. No obligation, and I will tell you if I am not the right fit.",
};

// Closing section on the home and portfolio pages, and the label on every
// "start a project" button. All of them lead to the form on /services.
export const contactCta = {
  heading: "Tell me about your project",
  body: [
    "Tell me what you are building and when you need it. I will reply with a price, a timeline, and an honest view of whether I am the right fit.",
  ],
  label: "Start a project",
};

// Where every "start a project" button goes: the contact form at the foot of
// /services.
export const CONTACT_HREF = "/services#contact";

// Rendered under every blog post. The audit for internal linking opportunities
// is handled once here rather than by editing individual posts in Storyblok.
export const blogCta = {
  heading: "Need a site building?",
  body: "I am a freelance web developer in Bali, building marketing sites, Shopify stores, and rebuilds. I also help businesses show up in AI answers.",
  href: "/services",
  label: "See what I do",
};
