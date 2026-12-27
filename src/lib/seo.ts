import { faqs } from "@/lib/faqs";
import { serviceAreas } from "@/lib/locations";
import { site } from "@/lib/site";

export const services = [
  { name: "Custom web app development", description: "Fast, SEO-friendly web apps and portals built with Next.js, React and Node.js." },
  { name: "Mobile app development", description: "Android and iOS apps built with React Native and Flutter." },
  { name: "Taxi and ride-hailing app development", description: "Customer app, driver app and admin dashboard with live tracking, dispatch, scheduled rides and payments." },
  { name: "GPS tracking and fleet software", description: "Real-time vehicle tracking dashboards with trip history, alerts and reports." },
  { name: "SaaS and admin dashboard development", description: "Dashboards with roles, analytics, reports and billing." },
  { name: "Cloud and DevOps on AWS", description: "Secure cloud setup, CI/CD, backups and monitoring." },
  { name: "AI integration", description: "Chatbots, smart search and automation using leading AI models." },
  { name: "UI/UX design", description: "Modern interfaces, prototypes and design systems." },
] as const;

/** Structured data for search engines (schema.org JSON-LD). */
export function buildJsonLd() {
  const orgId = `${site.url}/#organization`;
  const sameAs = Object.values(site.social).filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: site.name,
        url: site.url,
        logo: { "@type": "ImageObject", url: `${site.url}/logo-512.png`, width: 512, height: 512 },
        email: site.email,
        description: site.description,
        ...(sameAs.length ? { sameAs } : {}),
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          email: site.email,
          ...(site.phone ? { telephone: site.phone } : {}),
          availableLanguage: ["English", "Tamil"],
          areaServed: ["IN", "Worldwide"],
        },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${site.url}/#service`,
        name: site.name,
        url: site.url,
        image: `${site.url}/logo-512.png`,
        email: site.email,
        parentOrganization: { "@id": orgId },
        ...(site.phone ? { telephone: site.phone } : {}),
        ...(site.googleBusinessUrl ? { hasMap: site.googleBusinessUrl } : {}),
        address: {
          "@type": "PostalAddress",
          ...(site.address.street ? { streetAddress: site.address.street } : {}),
          ...(site.address.locality ? { addressLocality: site.address.locality } : {}),
          ...(site.address.postalCode ? { postalCode: site.address.postalCode } : {}),
          addressRegion: site.address.region,
          addressCountry: site.address.country,
        },
        areaServed: [...serviceAreas, { "@type": "Place", name: "Worldwide" }],
        knowsLanguage: ["en", "ta"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Software development services",
          itemListElement: services.map((s) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: s.name, description: s.description, provider: { "@id": orgId } },
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        publisher: { "@id": orgId },
        inLanguage: "en",
      },
      {
        "@type": "FAQPage",
        "@id": `${site.url}/#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}
