import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { landingPages } from "@/lib/locations";

/** Where we work, with links to each local and India-wide page. */
export function Areas() {
  return (
    <section id="areas" className="relative px-4 py-24">
      <SectionHeading
        eyebrow="From Kanyakumari to the world"
        title={
          <>
            Based in Kanyakumari, <span className="text-gradient">building for everywhere</span>
          </>
        }
        description="We work with businesses in Nagercoil, Marthandam and across Kanyakumari district, with clients all over India, and with startups abroad."
      />
      <ul className="mx-auto mt-14 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {landingPages.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/${p.slug}`}
              className="spotlight group relative flex h-full items-start justify-between gap-4 rounded-3xl border border-white/[0.08] bg-white/[0.02] p-6 transition-colors hover:border-white/20"
            >
              <div>
                <p className="flex items-center gap-1.5 text-xs tracking-[0.14em] text-brand-2 uppercase">
                  <MapPin className="size-3.5" aria-hidden />
                  {p.eyebrow}
                </p>
                <p className="mt-3 font-semibold">{p.label}</p>
              </div>
              <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
