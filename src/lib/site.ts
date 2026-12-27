export const site = {
  name: "SB Dev Technologies",
  shortName: "SB Dev",
  tagline: "Custom web and mobile app development",
  description:
    "SB Dev Technologies is a custom software development company building web apps, Android and iOS apps, taxi booking platforms and GPS tracking dashboards for startups and businesses worldwide.",
  title: "SB Dev Technologies | Custom Web & Mobile App Development Company",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sbdevtechnologies.com",
  email: "ceo@sbdevtechnologies.com",
  location: "Tamil Nadu, India",
  // TODO(Suresh): add your real profile links, or leave empty to hide them.
  social: {
    github: "https://github.com/sureshbjra",
    linkedin: "",
    x: "",
  },
  nav: [
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "Process", href: "#process" },
    { label: "FAQ", href: "#faq" },
  ],
} as const;
