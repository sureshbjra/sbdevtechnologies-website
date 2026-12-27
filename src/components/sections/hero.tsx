"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HeroSlider } from "@/components/hero-slider";

const words = ["web apps", "mobile apps", "websites", "dashboards", "online stores"];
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

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden px-4 pt-32 pb-16 sm:pt-40">
      <Aurora />
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10">
      <div className="text-center lg:text-left">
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
          className="mt-8 font-display text-[2.5rem] leading-[1.05] font-semibold tracking-[-0.04em] text-balance sm:text-6xl lg:text-[3.5rem] xl:text-[4rem]"
        >
          We design and build
          <br />
          <RotatingWord /> <span className="text-foreground/90">that grow</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.25 }}
          className="mx-auto mt-6 max-w-xl text-base text-pretty text-muted-foreground sm:text-lg lg:mx-0"
        >
          A web and mobile app development company from Kanyakumari, India. Swipe through apps and
          websites we built that people use every day, then let's build yours.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.4 }}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start"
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
          className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground sm:text-sm lg:justify-start"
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

      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.1, ease, delay: 0.3 }}
        className="mx-auto w-full max-w-2xl lg:max-w-none"
      >
        <HeroSlider />
      </motion.div>
      </div>
    </section>
  );
}
