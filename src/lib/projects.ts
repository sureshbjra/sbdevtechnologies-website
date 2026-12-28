export type Project = {
  slug: string;
  kicker: string;
  title: string;
  /** One line used on showcase banners. */
  tagline: string;
  text: string;
  points: string[];
  tech: string[];
  accent: string;
  /** Banner gradient for the showcase (Tailwind classes). */
  banner: string;
  /** Desktop screenshot in /public/projects, shown in a browser frame. */
  image: { src: string; alt: string };
  /** Phone screenshot in /public/projects, shown in a phone frame. */
  mobile: { src: string; alt: string };
  /** Opened by the Live site button. */
  liveUrl: string;
  /** Brand colours taken from the site, used by the hero as its slide comes in. */
  theme: { a: string; b: string; c: string };
};

export const projects: Project[] = [
  {
    slug: "fijigo",
    kicker: "Ride-hailing · Mobile + Web · Fiji",
    title: "FijiGo",
    tagline: "Taxi booking platform for Fiji",
    text: "A complete taxi booking platform for Fiji: a customer app, a driver app and an admin dashboard working together in real time.",
    points: [
      "Live driver tracking and instant ride matching",
      "Scheduled rides, fare calculation and dispatch",
      "GPS vehicle tracking dashboard for the fleet",
      "Admin dashboard with trips, drivers and analytics",
    ],
    tech: ["Customer & driver apps", "Node.js API", "Next.js", "PostgreSQL", "AWS"],
    accent: "from-brand-1/40 via-brand-3/20 to-transparent",
    banner: "from-[#2b2bb8] via-[#1d4fd8] to-[#0b7fd1]",
    image: {
      src: "/projects/fijigo.webp",
      alt: "FijiGo homepage with a FijiGo taxi and a rider booking on her phone",
    },
    mobile: { src: "/projects/fijigo-mobile.webp", alt: "FijiGo website on a phone: Your Ride. Your Island. Your Way." },
    liveUrl: "https://fiji-go.com/",
    theme: { a: "#1d4fd8", b: "#06b6d4", c: "#fbbf24" },
  },
  {
    slug: "rr-dental",
    kicker: "Healthcare · Website",
    title: "RR Dental Hospital",
    tagline: "3D website for a dental hospital",
    text: "A modern, 3D-led website for a dental hospital, built to explain treatments clearly and turn visitors into booked appointments.",
    points: [
      "Interactive 3D tooth that tells the care journey as you scroll",
      "Treatment guide, doctors, technology and smile gallery pages",
      "Before and after comparison slider",
      "Online appointment booking",
    ],
    tech: ["Next.js", "3D / WebGL", "Motion", "Tailwind CSS"],
    accent: "from-brand-2/40 via-brand-1/20 to-transparent",
    banner: "from-[#06204a] via-[#0b3b7a] to-[#0ea5e9]",
    image: { src: "/projects/rr-dental.webp", alt: "RR Dental Hospital website home page with a glowing 3D tooth" },
    mobile: { src: "/projects/rr-dental-mobile.webp", alt: "RR Dental Hospital website on a phone with a 3D tooth" },
    liveUrl: "https://sureshbjra.github.io/rr-dental-website/",
    theme: { a: "#0b3b7a", b: "#0ea5e9", c: "#5eead4" },
  },
  {
    slug: "vlc-pickles",
    kicker: "E-commerce · Website + Dashboard",
    title: "VLC Pickles",
    tagline: "Online shop with WhatsApp ordering",
    text: "An online shop for a family pickle kitchen in Kanyakumari, with ordering on WhatsApp and a dashboard the staff use to run orders.",
    points: [
      "Product showcase with sizes, prices and favourites",
      "Cart that sends the order straight to WhatsApp",
      "Order tracking for customers",
      "Staff dashboard for orders and sales",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Multi-language"],
    accent: "from-brand-3/40 via-brand-1/20 to-transparent",
    banner: "from-[#5b0a14] via-[#a3132a] to-[#e2483d]",
    image: { src: "/projects/vlc-pickles.webp", alt: "VLC Pickles online shop showing a jar of pure honey" },
    mobile: { src: "/projects/vlc-pickles-mobile.webp", alt: "VLC Pickles shop on a phone showing a jar of beef pickle" },
    liveUrl: "https://vlcpickles.com",
    theme: { a: "#a3132a", b: "#ea580c", c: "#fcd34d" },
  },
  {
    slug: "shrishti-school",
    kicker: "Education · Website",
    title: "Shrishti International School",
    tagline: "Admissions website for a play school",
    text: "A warm, admissions-focused website for a play school and kindergarten in Nagercoil, with a page for every class.",
    points: [
      "Online admission form and WhatsApp enquiries for each class",
      "Class pages with ages, timings and what children learn",
      "Local SEO so parents find the school on Google",
      "Fast and mobile-friendly for busy parents",
    ],
    tech: ["Responsive web", "Local SEO", "Admission form"],
    accent: "from-amber-400/30 via-brand-3/20 to-transparent",
    banner: "from-[#7a2e12] via-[#c2502a] to-[#f2a65a]",
    image: {
      src: "/projects/shrishti-kinder.webp",
      alt: "Shrishti International School website home page: Where little minds bloom with joy",
    },
    mobile: {
      src: "/projects/shrishti-kinder-mobile.webp",
      alt: "Shrishti International School website on a phone",
    },
    liveUrl: "https://sureshbjra.github.io/Shrishti-international-school-site/",
    theme: { a: "#c2502a", b: "#1e40af", c: "#fdba74" },
  },
  {
    slug: "blueberry-school",
    kicker: "Education · Website",
    title: "Blueberry Kids School",
    tagline: "Website for a play school and preschool",
    text: "A bright, friendly website for a play school and preschool in Ammandivilai, with a page for programs, facilities, gallery, admissions and contact.",
    points: [
      "Programs for Playgroup, Pre-KG, LKG and UKG",
      "Home banner that rotates the school's own photos",
      "Call, WhatsApp and admission enquiry from every page",
      "Local SEO so parents nearby find the school on Google",
    ],
    tech: ["Next.js", "Tailwind CSS", "shadcn/ui", "Motion", "Local SEO"],
    accent: "from-violet-500/35 via-pink-500/20 to-transparent",
    banner: "from-[#3b1a7a] via-[#5b2bb5] to-[#d6337f]",
    image: {
      src: "/projects/blueberry-school.webp",
      alt: "Blueberry Kids School website home page: children playing chess in class",
    },
    mobile: {
      src: "/projects/blueberry-school-mobile.webp",
      alt: "Blueberry Kids School website on a phone",
    },
    liveUrl: "https://sureshbjra.github.io/blueberry-school/",
    theme: { a: "#5b2bb5", b: "#d6337f", c: "#fbbf24" },
  },
];

export function hostOf(url: string) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}
