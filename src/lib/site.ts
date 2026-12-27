export const site = {
  name: "SB Dev Technologies",
  shortName: "SB Dev",
  tagline: "Custom web and mobile app development",
  description:
    "SB Dev Technologies is a web and mobile app development company in Kanyakumari, India. We build websites, Android and iOS apps, taxi booking platforms and dashboards for businesses in Nagercoil, across India and worldwide.",
  title: "SB Dev Technologies | Web & Mobile App Development Company in Kanyakumari, India",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sbdevtechnologies.com",
  email: "ceo@sbdevtechnologies.com",
  location: "Kanyakumari district, Tamil Nadu, India",
  // TODO(Suresh): fill these in when ready. Empty values are left out of the site and of Google's data.
  phone: "" as string, // e.g. "+91 98765 43210"
  address: {
    street: "" as string, // e.g. "12, Main Road"
    locality: "" as string, // town, e.g. "Nagercoil"
    postalCode: "" as string, // e.g. "629001"
    region: "Tamil Nadu",
    country: "IN",
  },
  googleBusinessUrl: "" as string, // your Google Business Profile link, once it is verified
  // TODO(Suresh): add your real profile links, or leave empty to hide them.
  social: {
    github: "https://github.com/sureshbjra",
    linkedin: "",
    x: "",
  },
  nav: [
    { label: "Services", href: "/#services" },
    { label: "Work", href: "/#work" },
    { label: "Process", href: "/#process" },
    { label: "FAQ", href: "/#faq" },
  ],
} as const;
