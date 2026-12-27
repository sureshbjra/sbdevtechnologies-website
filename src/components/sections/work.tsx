"use client";

import * as React from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { Activity, ArrowUpRight, Bell, Calendar, Car, Check, CreditCard, MapPin, Route, Users } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

/*
 * TODO(Suresh): these case studies describe your real projects without naming
 * the clients. Add client names, links or screenshots only once each client
 * has said it's OK to show them publicly.
 */
const projects = [
  {
    kicker: "Ride-hailing · Mobile + Web",
    title: "Taxi booking and dispatch platform",
    text: "A complete ride-hailing product for a taxi operator: a customer app, a driver app and an admin dashboard working together in real time.",
    points: [
      "Live driver tracking and instant ride matching",
      "Scheduled rides, driver subscriptions and coverage rules",
      "Mobile wallet payments and SMS notifications",
      "Admin dashboard with analytics and settings",
    ],
    accent: "from-brand-1/40 via-brand-3/20 to-transparent",
    visual: "ride",
  },
  {
    kicker: "Fleet · Real-time dashboard",
    title: "GPS vehicle tracking dashboard",
    text: "A live fleet dashboard that shows where every vehicle is, where it has been, and what needs attention right now.",
    points: [
      "Live map of every vehicle, updated in seconds",
      "Trip history and route playback",
      "Alerts for speed, stops and geofences",
      "Reports teams can export and share",
    ],
    accent: "from-brand-2/40 via-brand-1/20 to-transparent",
    visual: "fleet",
  },
] as const;

function RideVisual() {
  return (
    <div className="grid h-full grid-cols-2 gap-3 p-5">
      <div className="col-span-1 flex flex-col gap-3 rounded-2xl border border-white/10 bg-background/60 p-4">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <MapPin className="size-3.5 text-brand-2" /> Pickup
        </div>
        <div className="h-2 w-3/4 rounded-full bg-white/10" />
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Route className="size-3.5 text-brand-3" /> Drop-off
        </div>
        <div className="h-2 w-2/3 rounded-full bg-white/10" />
        <div className="mt-auto rounded-xl bg-primary py-2 text-center text-xs font-medium text-primary-foreground">
          Book ride
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <div className="rounded-2xl border border-white/10 bg-background/60 p-4">
          <div className="flex items-center gap-2 text-xs">
            <Car className="size-4 text-brand-2" /> Driver on the way
          </div>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-brand-2 to-brand-1"
              initial={{ width: "10%" }}
              whileInView={{ width: "72%" }}
              viewport={{ once: true }}
              transition={{ duration: 2, ease: "easeOut" }}
            />
          </div>
        </div>
        <div className="flex-1 rounded-2xl border border-white/10 bg-background/60 p-4">
          {[Calendar, CreditCard, Bell].map((Icon, i) => (
            <div key={i} className="mb-3 flex items-center gap-2 last:mb-0">
              <span className="grid size-6 place-items-center rounded-lg bg-white/10">
                <Icon className="size-3.5" />
              </span>
              <span className="h-1.5 flex-1 rounded-full bg-white/10" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function FleetVisual() {
  const bars = [40, 65, 52, 80, 60, 92, 74];
  return (
    <div className="grid h-full grid-rows-[auto_1fr] gap-3 p-5">
      <div className="grid grid-cols-3 gap-3">
        {[
          { icon: Car, label: "Online" },
          { icon: Activity, label: "Moving" },
          { icon: Users, label: "Drivers" },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl border border-white/10 bg-background/60 p-3">
            <s.icon className="size-4 text-brand-2" />
            <p className="mt-2 text-[11px] text-muted-foreground">{s.label}</p>
            <div className="mt-1 h-2 w-1/2 rounded-full bg-white/15" />
          </div>
        ))}
      </div>
      <div className="flex items-end gap-2 rounded-2xl border border-white/10 bg-background/60 p-4">
        {bars.map((h, i) => (
          <motion.div
            key={i}
            className="flex-1 rounded-md bg-gradient-to-t from-brand-1/40 to-brand-2"
            initial={{ height: "8%" }}
            whileInView={{ height: `${h}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
          />
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ project, index }: { project: (typeof projects)[number]; index: number }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const reverse = index % 2 === 1;

  return (
    <div ref={ref} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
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
      </Reveal>

      <motion.div style={{ y }} className={cn("relative", reverse && "lg:order-1")}>
        <div
          aria-hidden
          className={cn("absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br opacity-70 blur-2xl", project.accent)}
        />
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 bg-card/80 shadow-2xl backdrop-blur">
          <div className="bg-grid absolute inset-0 opacity-40" />
          <div className="relative h-full">{project.visual === "ride" ? <RideVisual /> : <FleetVisual />}</div>
        </div>
      </motion.div>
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
        description="Real products used every day by customers, drivers and operations teams."
      />
      <div className="mx-auto mt-20 flex max-w-6xl flex-col gap-28">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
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
