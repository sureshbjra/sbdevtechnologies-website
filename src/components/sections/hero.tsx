"use client";

import * as React from "react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowRight, Car, MapPin, Navigation, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const words = ["web apps", "mobile apps", "dashboards", "SaaS products", "real-time platforms"];
const ease = [0.22, 1, 0.36, 1] as const;

function RotatingWord() {
  const [index, setIndex] = React.useState(0);
  React.useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), 2600);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="relative inline-grid align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[index]}
          initial={{ y: "60%", opacity: 0, filter: "blur(10px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-60%", opacity: 0, filter: "blur(10px)" }}
          transition={{ duration: 0.6, ease }}
          className="text-gradient col-start-1 row-start-1 whitespace-nowrap pb-2"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function Aurora() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="bg-grid mask-radial absolute inset-0 opacity-70" />
      <div className="animate-aurora absolute -top-40 left-1/2 h-[38rem] w-[38rem] -translate-x-[70%] rounded-full bg-brand-1/40 blur-[120px]" />
      <div className="animate-aurora absolute -top-20 left-1/2 h-[30rem] w-[30rem] -translate-x-[10%] rounded-full bg-brand-2/30 blur-[120px] [animation-delay:-6s]" />
      <div className="animate-aurora absolute top-40 left-1/2 h-[24rem] w-[24rem] translate-x-[20%] rounded-full bg-brand-3/25 blur-[120px] [animation-delay:-12s]" />
      <div className="noise absolute inset-0 opacity-[0.06] mix-blend-overlay" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" />
    </div>
  );
}

/** A live-looking ride tracking panel, echoing the real-time products we build. */
function ProductPreview() {
  const ref = React.useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotateX = useSpring(useTransform(scrollYProgress, [0, 0.5], [18, 0]), { stiffness: 80, damping: 20 });
  const scale = useSpring(useTransform(scrollYProgress, [0, 0.5], [0.92, 1]), { stiffness: 80, damping: 20 });

  return (
    <div ref={ref} className="relative mx-auto mt-16 w-full max-w-5xl [perspective:1400px] sm:mt-20">
      <div aria-hidden className="absolute inset-x-10 -top-10 h-40 rounded-full bg-brand-1/30 blur-[80px]" />
      <motion.div
        style={{ rotateX, scale }}
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-card/70 p-2 shadow-[0_40px_120px_-30px_rgb(0_0_0/0.8)] backdrop-blur-xl"
      >
        <div className="flex items-center gap-2 border-b border-white/[0.06] px-4 py-3">
          <span className="size-3 rounded-full bg-white/15" />
          <span className="size-3 rounded-full bg-white/15" />
          <span className="size-3 rounded-full bg-white/15" />
          <div className="mx-auto rounded-full bg-white/[0.04] px-4 py-1 text-xs text-muted-foreground">
            dispatch.yourapp.com
          </div>
        </div>

        <div className="grid gap-2 p-2 md:grid-cols-[1fr_280px]">
          {/* Map */}
          <div className="relative h-72 overflow-hidden rounded-2xl bg-[oklch(0.16_0.02_260)] sm:h-96">
            <div className="bg-grid absolute inset-0 opacity-60" />
            <svg viewBox="0 0 600 380" className="absolute inset-0 size-full" aria-hidden>
              <path d="M0 120 C 150 90, 220 200, 380 160 S 560 60, 600 90" stroke="oklch(1 0 0 / 6%)" strokeWidth="18" fill="none" />
              <path d="M80 380 C 120 260, 260 280, 300 200 S 420 40, 470 0" stroke="oklch(1 0 0 / 6%)" strokeWidth="14" fill="none" />
              <path d="M0 300 C 200 320, 400 250, 600 300" stroke="oklch(1 0 0 / 5%)" strokeWidth="10" fill="none" />
              <motion.path
                d="M110 310 C 170 250, 230 270, 290 210 S 400 120, 480 90"
                stroke="url(#route)"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 2.4, ease: "easeInOut", delay: 0.8 }}
              />
              <defs>
                <linearGradient id="route" x1="0" x2="1">
                  <stop offset="0" stopColor="oklch(0.78 0.14 210)" />
                  <stop offset="1" stopColor="oklch(0.74 0.19 340)" />
                </linearGradient>
              </defs>
            </svg>

            <div className="absolute left-[16%] top-[78%] -translate-x-1/2 -translate-y-1/2">
              <span className="absolute inset-0 animate-ping rounded-full bg-brand-2/50" />
              <span className="relative grid size-8 place-items-center rounded-full bg-brand-2 text-background">
                <MapPin className="size-4" />
              </span>
            </div>
            <motion.div
              className="absolute left-[80%] top-[24%] -translate-x-1/2 -translate-y-1/2"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 3, type: "spring" }}
            >
              <span className="grid size-8 place-items-center rounded-full bg-brand-3 text-background">
                <Navigation className="size-4" />
              </span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 0.6, ease }}
              className="glass absolute bottom-4 left-4 flex items-center gap-3 rounded-2xl border border-white/10 px-4 py-3"
            >
              <span className="grid size-9 place-items-center rounded-xl bg-white/10">
                <Car className="size-4" />
              </span>
              <div>
                <p className="text-sm font-medium">Driver arriving</p>
                <p className="text-xs text-muted-foreground">Live location, updated every second</p>
              </div>
            </motion.div>
          </div>

          {/* Side panel */}
          <div className="hidden flex-col gap-2 md:flex">
            {[
              { icon: Zap, title: "Real-time updates", text: "Sockets and push, no refresh needed" },
              { icon: ShieldCheck, title: "Secure by default", text: "Token auth, roles and audit trails" },
              { icon: Sparkles, title: "Smooth on every device", text: "Web, Android and iOS from one team" },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 + i * 0.15, duration: 0.6, ease }}
                className="flex-1 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4"
              >
                <item.icon className="size-5 text-brand-2" />
                <p className="mt-3 text-sm font-medium">{item.title}</p>
                <p className="mt-1 text-xs text-muted-foreground">{item.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden px-4 pt-36 pb-16 sm:pt-44">
      <Aurora />
      <div className="mx-auto max-w-5xl text-center">
        <motion.a
          href="#contact"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
          className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] py-1 pr-3 pl-1 text-xs text-muted-foreground backdrop-blur transition-colors hover:border-white/20 hover:text-foreground sm:text-sm"
        >
          <span className="relative flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-2.5 py-0.5 text-emerald-300">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
            </span>
            Open
          </span>
          Now taking new projects for 2027
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
        </motion.a>

        <motion.h1
          initial={{ opacity: 0, y: 24, filter: "blur(12px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 1, ease, delay: 0.1 }}
          className="mt-8 font-display text-[2.6rem] leading-[1.05] font-semibold tracking-[-0.04em] text-balance sm:text-6xl md:text-7xl lg:text-[5.25rem]"
        >
          We design and build
          <br />
          <RotatingWord /> <span className="text-foreground/90">that grow</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.25 }}
          className="mx-auto mt-6 max-w-2xl text-base text-pretty text-muted-foreground sm:text-lg"
        >
          SB Dev Technologies is a web and mobile app development company from Kanyakumari, India. We turn
          ideas into fast, reliable websites and apps for businesses here at home and worldwide, from the first
          sketch to launch day and every update after.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.4 }}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <Button asChild size="lg">
            <a href="#contact">
              Start your project <ArrowRight />
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="#showcase">See live projects</a>
          </Button>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, ease, delay: 0.6 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground sm:text-sm"
        >
          <li className="flex items-center gap-1.5">
            <MapPin className="size-3.5 text-brand-2" aria-hidden /> Kanyakumari, India
          </li>
          <li className="flex items-center gap-1.5">
            <ShieldCheck className="size-3.5 text-brand-2" aria-hidden /> 4 products live
          </li>
          <li className="flex items-center gap-1.5">
            <Sparkles className="size-3.5 text-brand-2" aria-hidden /> Clients in India and abroad
          </li>
        </motion.ul>
      </div>

      <ProductPreview />
    </section>
  );
}
