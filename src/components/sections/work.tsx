"use client";

import * as React from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { ArrowUpRight, Bell, Calendar, Car, Check, CreditCard, Lock, MapPin, Route } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

type Project = {
  kicker: string;
  title: string;
  text: string;
  points: string[];
  tech: string[];
  accent: string;
  /** Screenshot in /public/projects, shown in a browser frame. */
  image?: { src: string; alt: string };
  /** Address shown in the frame's bar and opened by the Live site button. */
  liveUrl?: string;
  /** Mock visual used when there is no public site to show. */
  visual?: "ride";
};

const projects: Project[] = [
  {
    kicker: "Ride-hailing · Mobile + Web · Fiji",
    title: "FijiGo",
    text: "A complete taxi booking platform for Fiji: a customer app, a driver app and an admin dashboard working together in real time.",
    points: [
      "Live driver tracking and instant ride matching",
      "Scheduled rides, fare calculation and dispatch",
      "GPS vehicle tracking dashboard for the fleet",
      "Admin dashboard with trips, drivers and analytics",
    ],
    tech: ["Customer & driver apps", "Node.js API", "Next.js", "PostgreSQL", "AWS"],
    accent: "from-brand-1/40 via-brand-3/20 to-transparent",
    image: {
      src: "/projects/fijigo.webp",
      alt: "FijiGo homepage: Your Ride. Your Journey. Your Way. with a FijiGo taxi and a rider booking on her phone",
    },
    liveUrl: "https://fiji-go.com/",
  },
  {
    kicker: "Healthcare · Website",
    title: "RR Dental Hospital",
    text: "A modern, 3D-led website for a dental hospital, built to explain treatments clearly and turn visitors into booked appointments.",
    points: [
      "Interactive 3D tooth that tells the care journey as you scroll",
      "Treatment guide, doctors, technology and smile gallery pages",
      "Before and after comparison slider",
      "Online appointment booking",
    ],
    tech: ["Next.js", "3D / WebGL", "Motion", "Tailwind CSS"],
    accent: "from-brand-2/40 via-brand-1/20 to-transparent",
    image: { src: "/projects/rr-dental.webp", alt: "RR Dental Hospital website home page with a glowing 3D tooth" },
    liveUrl: "https://sureshbjra.github.io/rr-dental-website/",
  },
  {
    kicker: "E-commerce · Website + Dashboard",
    title: "VLC Pickles",
    text: "An online shop for a family pickle kitchen in Kanyakumari, with ordering on WhatsApp and a dashboard the staff use to run orders.",
    points: [
      "Product showcase with sizes, prices and favourites",
      "Cart that sends the order straight to WhatsApp",
      "Order tracking for customers",
      "Staff dashboard for orders and sales",
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Multi-language"],
    accent: "from-brand-3/40 via-brand-1/20 to-transparent",
    image: { src: "/projects/vlc-pickles.webp", alt: "VLC Pickles online shop showing a jar of pure honey" },
    liveUrl: "https://vlcpickles.com",
  },
  {
    kicker: "Education · Website",
    title: "Shrishti International School",
    text: "A warm, admissions-focused website for a play school and kindergarten in Nagercoil, with a page for every class.",
    points: [
      "Online admission form and WhatsApp enquiries for each class",
      "Class pages with ages, timings and what children learn",
      "Local SEO so parents find the school on Google",
      "Fast and mobile-friendly for busy parents",
    ],
    tech: ["Responsive web", "Local SEO", "Admission form"],
    accent: "from-amber-400/30 via-brand-3/20 to-transparent",
    image: { src: "/projects/shrishti-kinder.webp", alt: "Shrishti International School website home page: Where little minds bloom with joy" },
    liveUrl: "https://sureshbjra.github.io/Shrishti-international-school-site/",
  },
];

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

function hostOf(url: string) {
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
}

function BrowserFrame({ project }: { project: Project }) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-card/80 shadow-2xl backdrop-blur">
      <div className="flex items-center gap-3 border-b border-white/10 bg-background/60 px-4 py-3">
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-2.5 rounded-full bg-[#ff5f57]" />
          <span className="size-2.5 rounded-full bg-[#febc2e]" />
          <span className="size-2.5 rounded-full bg-[#28c840]" />
        </div>
        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-[11px] text-muted-foreground">
          <Lock className="size-3 shrink-0" aria-hidden />
          <span className="truncate">{project.liveUrl ? hostOf(project.liveUrl) : `${project.title} · client platform`}</span>
        </div>
      </div>
      <div className="group/shot relative aspect-[16/10] overflow-hidden">
        {project.image ? (
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-cover object-top transition-transform duration-700 ease-out group-hover/shot:scale-[1.04]"
          />
        ) : (
          <>
            <div className="bg-grid absolute inset-0 opacity-40" />
            <div className="relative h-full">
              <RideVisual />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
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
        <ul className="mt-8 flex flex-wrap gap-2" aria-label="Technology">
          {project.tech.map((t) => (
            <li key={t} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-muted-foreground">
              {t}
            </li>
          ))}
        </ul>
        {project.liveUrl ? (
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
        ) : (
          <p className="mt-8 inline-flex items-center gap-2 text-xs text-muted-foreground">
            <Lock className="size-3.5" aria-hidden /> Client platform, demo on request
          </p>
        )}
      </Reveal>

      <motion.div style={{ y }} className={cn("relative", reverse && "lg:order-1")}>
        <div
          aria-hidden
          className={cn("absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br opacity-70 blur-2xl", project.accent)}
        />
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open the ${project.title} website in a new tab`}
            className="relative block rounded-3xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-2"
          >
            <BrowserFrame project={project} />
          </a>
        ) : (
          <div className="relative">
            <BrowserFrame project={project} />
          </div>
        )}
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
        description="Real products used every day by riders, patients, parents and shoppers. Open any of them live."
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
