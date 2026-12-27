"use client";

import * as React from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";
import { BrowserMock, PhoneMock } from "@/components/device-mockup";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { projects, type Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const phoneY = useTransform(scrollYProgress, [0, 1], [90, -40]);
  const reverse = index % 2 === 1;

  return (
    <div ref={ref} className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <Reveal className={cn(reverse && "lg:order-2")}>
        <p className="text-xs font-medium tracking-[0.18em] text-brand-2 uppercase">{project.kicker}</p>
        <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{project.title}</h3>
        <p className="mt-4 text-pretty text-muted-foreground">{project.text}</p>
        <ul className="mt-8 space-y-3">
          {project.points.map((p) => (
            <li key={p} className="flex items-start gap-3 text-sm">
              <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-1/20 text-brand-2">
                <Check className="size-3" />
              </span>
              {p}
            </li>
          ))}
        </ul>
        <ul className="mt-8 flex flex-wrap gap-2" aria-label="Technology">
          {project.tech.map((t) => (
            <li key={t} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-muted-foreground">
              {t}
            </li>
          ))}
        </ul>
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-8 inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
        >
          Live site
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          <span className="sr-only">(opens {project.title} in a new tab)</span>
        </a>
      </Reveal>

      <div className={cn("relative pr-[12%] pb-[10%]", reverse && "lg:order-1")}>
        <div
          aria-hidden
          className={cn("absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br opacity-70 blur-2xl", project.accent)}
        />
        <motion.a
          style={{ y }}
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open the ${project.title} website in a new tab`}
          className="relative block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-2"
        >
          <BrowserMock project={project} />
        </motion.a>
        <motion.div style={{ y: phoneY }} className="absolute right-0 bottom-0 w-[24%]" aria-hidden>
          <PhoneMock project={project} />
        </motion.div>
      </div>
    </div>
  );
}

export function Work() {
  return (
    <section id="work" className="relative px-4 py-24 sm:py-32">
      <SectionHeading
        eyebrow="Selected work"
        title={
          <>
            Products we&apos;ve <span className="text-gradient">built and shipped</span>
          </>
        }
        description="Real products used every day by riders, patients, parents and shoppers. Open any of them live."
      />
      <div className="mx-auto mt-20 flex max-w-6xl flex-col gap-28">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} />
        ))}
      </div>
      <Reveal className="mx-auto mt-24 max-w-6xl">
        <a
          href="#contact"
          className="group flex flex-col items-start justify-between gap-4 rounded-3xl border border-dashed border-white/15 p-8 transition-colors hover:border-white/30 hover:bg-white/[0.02] sm:flex-row sm:items-center"
        >
          <div>
            <p className="text-lg font-semibold tracking-tight">Your product could be next</p>
            <p className="mt-1 text-sm text-muted-foreground">Tell us what you want to build and we&apos;ll reply with a plan.</p>
          </div>
          <span className="inline-flex items-center gap-2 text-sm font-medium">
            Let&apos;s talk
            <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </a>
      </Reveal>
    </section>
  );
}
