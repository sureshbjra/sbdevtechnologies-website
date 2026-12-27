import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Check, MapPin } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/sections/footer";
import { Contact } from "@/components/sections/contact";
import { BrowserMock, PhoneMock } from "@/components/device-mockup";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getLandingPage, landingPages } from "@/lib/locations";
import { projects } from "@/lib/projects";
import { services } from "@/lib/seo";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return landingPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getLandingPage(slug);
  if (!page) return {};
  const url = `/${page.slug}`;
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    keywords: page.keywords,
    alternates: { canonical: url },
    openGraph: { type: "website", url, siteName: site.name, title: `${page.metaTitle} | ${site.name}`, description: page.metaDescription },
    twitter: { card: "summary_large_image", title: `${page.metaTitle} | ${site.name}`, description: page.metaDescription },
  };
}

export default async function LandingPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getLandingPage(slug);
  if (!page) notFound();

  const pageUrl = `${site.url}/${page.slug}`;
  const shown = page.projects.map((s) => projects.find((p) => p.slug === s)).filter((p) => p !== undefined);
  const featured = page.services
    .map((name) => services.find((s) => s.name === name))
    .filter((s) => s !== undefined);
  const others = landingPages.filter((p) => p.slug !== page.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${pageUrl}#service`,
        name: page.h1,
        description: page.metaDescription,
        url: pageUrl,
        serviceType: featured.map((s) => s.name),
        provider: { "@id": `${site.url}/#organization` },
        areaServed: { "@type": page.area.type, name: page.area.name },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: site.name, item: site.url },
          { "@type": "ListItem", position: 2, name: page.label, item: pageUrl },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        mainEntity: page.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Navbar />
      <main id="main">
        <section className="relative isolate overflow-hidden px-4 pt-36 pb-16 sm:pt-44">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
            <div className="bg-grid mask-radial absolute inset-0 opacity-60" />
            <div className="absolute -top-40 left-1/2 h-[32rem] w-[32rem] -translate-x-[70%] rounded-full bg-brand-1/35 blur-[120px]" />
            <div className="absolute -top-20 left-1/2 h-[26rem] w-[26rem] -translate-x-[10%] rounded-full bg-brand-2/25 blur-[120px]" />
          </div>
          <nav aria-label="Breadcrumb" className="mx-auto max-w-4xl text-center text-xs text-muted-foreground">
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span aria-current="page">{page.label}</span>
          </nav>
          <Reveal className="mx-auto mt-6 max-w-4xl text-center">
            <Badge>
              <MapPin className="size-3.5 text-brand-2" />
              {page.eyebrow}
            </Badge>
            <h1 className="mt-6 font-display text-4xl leading-[1.05] font-semibold tracking-[-0.03em] text-balance sm:text-6xl">
              {page.h1}
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base text-pretty text-muted-foreground sm:text-lg">{page.intro}</p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild size="lg">
                <a href="#contact">
                  Get a free quote <ArrowRight />
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="/#work">See our work</Link>
              </Button>
            </div>
          </Reveal>
        </section>

        <section aria-labelledby="what-we-build" className="px-4 py-16">
          <div className="mx-auto max-w-6xl">
            <h2 id="what-we-build" className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              What we build
            </h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {featured.map((s) => (
                <li key={s.name} className="spotlight relative rounded-3xl border border-white/[0.08] bg-white/[0.02] p-6">
                  <h3 className="text-lg font-semibold">{s.name}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="why-us" className="px-4 py-16">
          <div className="mx-auto max-w-6xl">
            <h2 id="why-us" className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Why work with {site.name}
            </h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {page.reasons.map((r) => (
                <li key={r.title} className="rounded-3xl border border-white/[0.08] bg-white/[0.02] p-6">
                  <span className="grid size-8 place-items-center rounded-full bg-brand-1/20 text-brand-2">
                    <Check className="size-4" />
                  </span>
                  <h3 className="mt-4 font-semibold">{r.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{r.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="our-work" className="px-4 py-16">
          <div className="mx-auto max-w-6xl">
            <h2 id="our-work" className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Live projects we built
            </h2>
            <ul className="mt-10 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
              {shown.map((p) => (
                <li key={p.slug}>
                  <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="group block">
                    <div className="relative pr-[14%] pb-[10%]">
                      <BrowserMock project={p} sizes="(min-width: 1024px) 360px, (min-width: 768px) 45vw, 90vw" />
                      <PhoneMock project={p} className="absolute right-0 bottom-0 w-[26%]" />
                    </div>
                    <p className="mt-5 text-xs tracking-[0.16em] text-brand-2 uppercase">{p.kicker}</p>
                    <h3 className="mt-2 flex items-center gap-1.5 text-lg font-semibold">
                      {p.title}
                      <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">{p.tagline}</p>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="areas" className="px-4 py-16">
          <div className="mx-auto max-w-6xl rounded-[2rem] border border-white/[0.08] bg-white/[0.02] p-8 sm:p-10">
            <h2 id="areas" className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
              Areas we serve
            </h2>
            <ul className="mt-6 flex flex-wrap gap-2">
              {page.nearby.map((t) => (
                <li key={t} className="rounded-full border border-white/10 px-3 py-1 text-sm text-muted-foreground">
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm font-medium">More from {site.name}</p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/${o.slug}`} className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
                    {o.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="faq" className="px-4 py-16">
          <div className="mx-auto max-w-3xl">
            <h2 id="faq" className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
              Questions
            </h2>
            <div className="mt-8 divide-y divide-white/[0.08] rounded-3xl border border-white/[0.08]">
              {page.faqs.map((f) => (
                <details key={f.q} className="group p-6 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                    {f.q}
                    <span aria-hidden className="text-muted-foreground transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm text-muted-foreground">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <Contact />
      </main>
      <Footer />
    </>
  );
}
