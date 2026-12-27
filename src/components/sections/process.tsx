"use client";

import * as React from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { Compass, PenTool, Code2, Rocket, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion/reveal";

const steps: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Compass,
    title: "Discover",
    text: "A free call to understand your idea, your users and your budget. You get a clear scope, timeline and fixed quote.",
  },
  {
    icon: PenTool,
    title: "Design",
    text: "Wireframes and polished screens you can click through, so you see the product before we write the code.",
  },
  {
    icon: Code2,
    title: "Build",
    text: "Short sprints with a working demo you can try every week. Clean, tested code that you own.",
  },
  {
    icon: Rocket,
    title: "Launch & grow",
    text: "We publish to the web and app stores, monitor everything, and keep improving the product with you.",
  },
];

export function Process() {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });

  return (
    <section id="process" className="relative px-4 py-24 sm:py-32">
      <SectionHeading
        eyebrow="How we work"
        title={
          <>
            A simple process, <span className="text-gradient">no surprises</span>
          </>
        }
        description="You always know what's happening, what's next and what it costs."
      />

      <div ref={ref} className="relative mx-auto mt-20 max-w-3xl">
        <div aria-hidden className="absolute top-2 bottom-2 left-6 w-px bg-white/10 sm:left-1/2" />
        <motion.div
          aria-hidden
          style={{ scaleY }}
          className="absolute top-2 bottom-2 left-6 w-px origin-top bg-gradient-to-b from-brand-2 via-brand-1 to-brand-3 sm:left-1/2"
        />
        <ol className="space-y-14">
          {steps.map((s, i) => (
            <li key={s.title} className="relative grid grid-cols-[3rem_1fr] gap-6 sm:grid-cols-2 sm:gap-16">
              <span className="absolute top-0 left-6 z-10 grid size-12 -translate-x-1/2 place-items-center rounded-2xl border border-white/10 bg-card shadow-[0_0_30px_-5px_var(--brand-1)] sm:left-1/2">
                <s.icon className="size-5" />
              </span>
              <Reveal
                delay={0.05}
                className={
                  i % 2 === 0
                    ? "col-start-2 sm:col-start-1 sm:pr-10 sm:text-right"
                    : "col-start-2 sm:col-start-2 sm:pl-10"
                }
              >
                <p className="font-mono text-xs text-brand-2">0{i + 1}</p>
                <h3 className="mt-2 text-xl font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
