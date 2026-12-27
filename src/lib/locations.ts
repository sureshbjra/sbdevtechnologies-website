/**
 * Landing pages for local and India-wide searches.
 * Each page has its own wording so it is useful on its own, not a copy with the town swapped.
 */
export type LandingPage = {
  slug: string;
  /** Short label for links and breadcrumbs. */
  label: string;
  /** Where the page is aimed, used in structured data. */
  area: { name: string; type: "City" | "AdministrativeArea" | "Country" };
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  eyebrow: string;
  h1: string;
  intro: string;
  /** Names from the services list in lib/seo.ts to put first. */
  services: string[];
  reasons: { title: string; text: string }[];
  /** Project slugs from lib/projects.ts to show. */
  projects: string[];
  nearby: string[];
  faqs: { q: string; a: string }[];
};

const kanyakumariTowns = [
  "Nagercoil",
  "Marthandam",
  "Thuckalay",
  "Kuzhithurai",
  "Colachel",
  "Kanyakumari",
  "Padmanabhapuram",
  "Eraniel",
  "Monday Market",
  "Karungal",
  "Kaliyakkavilai",
  "Anjugramam",
];

export const landingPages: LandingPage[] = [
  {
    slug: "web-development-company-kanyakumari",
    label: "Web development in Kanyakumari",
    area: { name: "Kanyakumari district", type: "AdministrativeArea" },
    metaTitle: "Web Development Company in Kanyakumari District",
    metaDescription:
      "SB Dev Technologies builds fast, mobile-friendly websites, online shops and web apps for businesses in Kanyakumari district: Nagercoil, Marthandam, Thuckalay, Colachel and nearby towns.",
    keywords: [
      "web development company in Kanyakumari",
      "website design Kanyakumari",
      "software company in Kanyakumari district",
      "website developers near me Kanyakumari",
      "IT company Kanyakumari",
    ],
    eyebrow: "Kanyakumari district",
    h1: "Web development company in Kanyakumari district",
    intro:
      "We are a software studio from Kanyakumari district. We build websites, online shops and web apps for local schools, hospitals, shops and startups, and the same team builds apps used by clients abroad. You get a modern site that loads fast on any phone and helps people find you on Google.",
    services: ["Custom web app development", "UI/UX design", "SaaS and admin dashboard development", "Mobile app development"],
    reasons: [
      { title: "Local and easy to reach", text: "We are in the district, so a face-to-face meeting is easy to plan when you want one." },
      { title: "Built for Google", text: "Clean code, fast pages and local SEO, so people nearby can find your business." },
      { title: "Proven on real projects", text: "A pickle shop and a play school here in the district already run on sites we built." },
      { title: "You own everything", text: "Domain, code and hosting accounts are in your name from day one." },
    ],
    projects: ["vlc-pickles", "shrishti-school", "rr-dental"],
    nearby: kanyakumariTowns,
    faqs: [
      {
        q: "Do you build websites for small businesses in Kanyakumari district?",
        a: "Yes. We build websites and online shops for shops, schools, clinics and other local businesses across Kanyakumari district, from a simple business site to a full online store.",
      },
      {
        q: "Can you help my business show up on Google?",
        a: "Yes. Every site we build has clean page titles, fast loading and structured data. We can also help you set up your Google Business Profile.",
      },
      {
        q: "Can we meet in person?",
        a: "Yes. We are based in Kanyakumari district, so we can plan a meeting in person when it helps.",
      },
    ],
  },
  {
    slug: "website-design-nagercoil",
    label: "Website design in Nagercoil",
    area: { name: "Nagercoil", type: "City" },
    metaTitle: "Website Design and Development in Nagercoil",
    metaDescription:
      "Website design and development in Nagercoil for shops, schools, clinics and startups. Modern, fast, mobile-friendly sites with WhatsApp enquiries and local SEO.",
    keywords: [
      "website design Nagercoil",
      "web development company Nagercoil",
      "web designers in Nagercoil",
      "ecommerce website Nagercoil",
      "school website design Nagercoil",
    ],
    eyebrow: "Nagercoil",
    h1: "Website design and development in Nagercoil",
    intro:
      "Looking for a website for your business in Nagercoil? We design and build modern websites that look great on phones, load quickly and turn visitors into calls, WhatsApp messages and bookings. Schools, clinics and shops around Nagercoil already use sites we built.",
    services: ["Custom web app development", "UI/UX design", "Mobile app development"],
    reasons: [
      { title: "WhatsApp built in", text: "Visitors can message you in one tap, with the details already filled in." },
      { title: "Mobile first", text: "Most of your customers browse on a phone, so we design for the phone first." },
      { title: "English and Tamil", text: "We can build your site in English, Tamil or both." },
      { title: "Help after launch", text: "Updates, new pages and fixes whenever you need them." },
    ],
    projects: ["shrishti-school", "rr-dental", "vlc-pickles"],
    nearby: ["Vadasery", "Kottar", "Parvathipuram", "Asaripallam", "Ramanputhur", "Suchindram", "Kanyakumari", "Thuckalay"],
    faqs: [
      {
        q: "How long does a website take?",
        a: "A business website usually takes one to three weeks, depending on the number of pages. A larger web app takes longer, and we agree a timeline before we start.",
      },
      {
        q: "Can I update the website myself?",
        a: "Yes. We can add an easy admin area, or we can handle updates for you on a support plan.",
      },
    ],
  },
  {
    slug: "app-development-marthandam",
    label: "Apps and websites in Marthandam",
    area: { name: "Marthandam", type: "City" },
    metaTitle: "Mobile App and Website Development in Marthandam",
    metaDescription:
      "Mobile app and website development for businesses in Marthandam, Thuckalay and Kuzhithurai. Android and iOS apps, booking systems and online shops.",
    keywords: [
      "app development Marthandam",
      "website development Marthandam",
      "software company Marthandam",
      "mobile app developers Thuckalay",
      "website design Kuzhithurai",
    ],
    eyebrow: "Marthandam · Thuckalay · Kuzhithurai",
    h1: "Mobile app and website development in Marthandam",
    intro:
      "We help businesses in Marthandam and the western side of the district go online with apps and websites that work. That can be a booking app for your service, an online shop for your products, or a dashboard to run your staff and orders.",
    services: ["Mobile app development", "Custom web app development", "SaaS and admin dashboard development"],
    reasons: [
      { title: "Apps and websites from one team", text: "Android, iOS and web, all built and looked after by the same people." },
      { title: "Booking and ordering", text: "We have built taxi booking, appointment booking and WhatsApp ordering." },
      { title: "Clear prices", text: "A fixed quote with a clear scope before any work starts." },
      { title: "Close by", text: "We are in Kanyakumari district, so you can talk to us directly." },
    ],
    projects: ["fijigo", "vlc-pickles", "rr-dental"],
    nearby: ["Thuckalay", "Kuzhithurai", "Karungal", "Kaliyakkavilai", "Colachel", "Monday Market", "Eraniel", "Padmanabhapuram"],
    faqs: [
      {
        q: "Can you build an Android and iPhone app for my business?",
        a: "Yes. We build apps for Android and iOS, along with the admin dashboard you need to manage them.",
      },
      {
        q: "How much does an app cost?",
        a: "It depends on the features. After a short call we send a fixed quote, so you know the full cost before we begin.",
      },
    ],
  },
  {
    slug: "mobile-app-development-company-india",
    label: "Mobile app development in India",
    area: { name: "India", type: "Country" },
    metaTitle: "Mobile App Development Company in India",
    metaDescription:
      "Android and iOS app development company in India. Customer apps, driver apps, booking apps and admin dashboards for startups and businesses across India and worldwide.",
    keywords: [
      "mobile app development company in India",
      "Android app development company India",
      "iOS app developers India",
      "React Native app development India",
      "hire app developers India",
    ],
    eyebrow: "Across India",
    h1: "Mobile app development company in India",
    intro:
      "We build Android and iOS apps for startups and businesses across India. From a single booking app to a full platform with customer, driver and admin apps, we plan, design, build, launch and keep improving it with you. We work remotely with clients anywhere in India and abroad.",
    services: ["Mobile app development", "Taxi and ride-hailing app development", "SaaS and admin dashboard development", "Cloud and DevOps on AWS"],
    reasons: [
      { title: "Real-time experience", text: "Live tracking, instant matching and push notifications, already running in production." },
      { title: "One team end to end", text: "Design, apps, backend API, admin dashboard and cloud setup." },
      { title: "Remote-friendly", text: "Weekly demos and updates, wherever you are in India." },
      { title: "Your code, your accounts", text: "Full source code and store accounts handed over to you." },
    ],
    projects: ["fijigo", "rr-dental", "vlc-pickles"],
    nearby: ["Chennai", "Bengaluru", "Kochi", "Thiruvananthapuram", "Coimbatore", "Madurai", "Hyderabad", "Mumbai", "Delhi NCR", "Pune"],
    faqs: [
      {
        q: "Do you work with clients outside Tamil Nadu?",
        a: "Yes. We work remotely with clients across India and abroad, with regular calls and weekly demos.",
      },
      {
        q: "Do you build with React Native or Flutter?",
        a: "Both. We pick the one that suits your app, your budget and your team, and explain why.",
      },
    ],
  },
  {
    slug: "web-development-company-india",
    label: "Web development in India",
    area: { name: "India", type: "Country" },
    metaTitle: "Web Development Company in India",
    metaDescription:
      "Web development company in India building fast Next.js websites, web apps, SaaS products and admin dashboards for businesses across India and abroad.",
    keywords: [
      "web development company in India",
      "Next.js development company India",
      "SaaS development company India",
      "custom web application development India",
      "outsource web development India",
    ],
    eyebrow: "Across India",
    h1: "Web development company in India",
    intro:
      "We build websites, web apps and SaaS products with Next.js, React and Node.js for businesses across India. Fast, secure and easy to grow, with search-friendly pages from the start. Our clients range from local businesses to platforms used overseas.",
    services: ["Custom web app development", "SaaS and admin dashboard development", "AI integration", "Cloud and DevOps on AWS"],
    reasons: [
      { title: "Modern stack", text: "Next.js, TypeScript, PostgreSQL and AWS, the tools used by leading product teams." },
      { title: "Search friendly", text: "Fast pages, structured data and clean URLs that Google can read." },
      { title: "Built to grow", text: "Roles, dashboards, reports and integrations that scale with your business." },
      { title: "Honest process", text: "Clear scope, weekly demos and no surprises on cost." },
    ],
    projects: ["fijigo", "vlc-pickles", "shrishti-school"],
    nearby: ["Chennai", "Bengaluru", "Kochi", "Coimbatore", "Madurai", "Hyderabad", "Mumbai", "Delhi NCR", "Pune", "Kolkata"],
    faqs: [
      {
        q: "Can you take over an existing website or web app?",
        a: "Yes. We review the code first, tell you honestly what we find, then fix, improve or extend it.",
      },
      {
        q: "Do you offer support after launch?",
        a: "Yes. Monthly support plans cover updates, monitoring, security patches and new features.",
      },
    ],
  },
  {
    slug: "taxi-booking-app-development-india",
    label: "Taxi booking app development",
    area: { name: "India", type: "Country" },
    metaTitle: "Taxi Booking App Development Company in India",
    metaDescription:
      "Taxi and ride-hailing app development: customer app, driver app and admin dashboard with live tracking, dispatch, scheduled rides and payments. Built and running in production.",
    keywords: [
      "taxi booking app development company India",
      "ride hailing app development",
      "taxi dispatch software development",
      "cab booking app developers",
      "driver app and admin dashboard development",
    ],
    eyebrow: "Ride-hailing",
    h1: "Taxi booking app development company in India",
    intro:
      "We built FijiGo, a taxi booking platform running in Fiji with a customer app, a driver app and an admin dashboard. We bring the same experience to your taxi, cab or delivery business, in India or anywhere else.",
    services: ["Taxi and ride-hailing app development", "GPS tracking and fleet software", "Mobile app development", "Cloud and DevOps on AWS"],
    reasons: [
      { title: "Already in production", text: "Live tracking, ride matching, fares and dispatch running for real riders." },
      { title: "Three apps, one platform", text: "Customer app, driver app and admin dashboard that work together in real time." },
      { title: "Fleet tracking", text: "GPS tracking dashboards with trip history, alerts and reports." },
      { title: "Your brand", text: "Your name, colours and pricing rules, not a generic template." },
    ],
    projects: ["fijigo"],
    nearby: ["Kanyakumari district", "Tamil Nadu", "Kerala", "Karnataka", "All of India", "Worldwide"],
    faqs: [
      {
        q: "What does a taxi booking platform include?",
        a: "A customer app to book and track rides, a driver app to accept and complete trips, and an admin dashboard for drivers, fares, trips and reports.",
      },
      {
        q: "Can you add scheduled rides and hourly rentals?",
        a: "Yes. Scheduled rides, hourly rentals, fare rules and promo codes can all be part of your platform.",
      },
    ],
  },
];

export function getLandingPage(slug: string) {
  return landingPages.find((p) => p.slug === slug);
}

/** Places we serve, for structured data. */
export const serviceAreas = [
  { "@type": "AdministrativeArea", name: "Kanyakumari district, Tamil Nadu" },
  ...["Nagercoil", "Marthandam", "Thuckalay", "Kuzhithurai", "Colachel", "Kanyakumari"].map((name) => ({
    "@type": "City",
    name,
  })),
  { "@type": "State", name: "Tamil Nadu" },
  { "@type": "Country", name: "India" },
];
