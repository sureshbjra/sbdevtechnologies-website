import { ArrowUpRight } from "lucide-react";
import { DeviceDuo } from "@/components/device-mockup";
import { PauseOffscreen } from "@/components/motion/pause-offscreen";
import { SectionHeading } from "@/components/section-heading";
import { projects, type Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

function Banner({ project, duplicate }: { project: Project; duplicate?: boolean }) {
  return (
    <li
      aria-hidden={duplicate || undefined}
      className={cn("w-[86vw] shrink-0 sm:w-[640px]", duplicate && "showcase-dup")}
    >
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={duplicate ? -1 : undefined}
        className={cn(
          "group relative flex h-full flex-col gap-6 overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-br p-6 sm:flex-row sm:items-center sm:p-8",
          "transition-transform duration-500 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-2",
          project.banner,
        )}
      >
        <div aria-hidden className="noise absolute inset-0 opacity-[0.05]" />
        <div aria-hidden className="absolute -top-24 -right-24 size-72 rounded-full bg-white/20 blur-3xl" />
        <div className="relative z-10 sm:w-[40%]">
          <p className="text-[11px] font-medium tracking-[0.18em] text-white/70 uppercase">{project.kicker}</p>
          <h3 className="mt-3 font-display text-2xl leading-tight font-semibold text-white sm:text-3xl">{project.title}</h3>
          <p className="mt-2 text-sm text-white/80">{project.tagline}</p>
          <span className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-black">
            View live
            <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
          <span className="sr-only">(opens {project.title} in a new tab)</span>
        </div>
        <DeviceDuo project={project} className="relative z-10 sm:w-[60%]" />
      </a>
    </li>
  );
}

/** Ad-style banners of live client products, scrolling as a marquee. */
export function Showcase() {
  return (
    <section id="showcase" aria-labelledby="showcase-title" className="relative py-20 sm:py-28">
      <SectionHeading
        eyebrow="Live right now"
        title={
          <span id="showcase-title">
            Products people <span className="text-gradient">use every day</span>
          </span>
        }
        description="Taxi booking in Fiji, a dental hospital, a pickle shop and two schools. Tap any banner to open the real site."
      />
      <PauseOffscreen className="showcase-viewport mask-fade-x group relative mt-14 flex overflow-hidden">
        <ul className="showcase-track animate-marquee flex shrink-0 gap-4 pr-4 [--marquee-duration:60s] group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]">
          {projects.map((p) => (
            <Banner key={p.slug} project={p} />
          ))}
          {projects.map((p) => (
            <Banner key={`${p.slug}-dup`} project={p} duplicate />
          ))}
        </ul>
      </PauseOffscreen>
    </section>
  );
}
