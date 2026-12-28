"use client";

import * as React from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { ArrowRight, MapPin, ShieldCheck, Sparkles } from "lucide-react";
import { HeroSlider } from "@/components/hero-slider";
import { projects } from "@/lib/projects";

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
          className="hero-word col-start-1 row-start-1 whitespace-nowrap pb-2"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** Morphing colour blobs and floating sparks, all in the active site's colours. */
function Backdrop() {
  const sparks = React.useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        left: `${(i * 53) % 100}%`,
        top: `${55 + ((i * 37) % 45)}%`,
        size: 2 + (i % 3),
        dur: `${8 + (i % 5) * 1.6}s`,
        delay: `${-(i * 0.9)}s`,
        dx: `${((i % 5) - 2) * 18}px`,
        color: i % 3 === 0 ? "var(--hero-c)" : i % 3 === 1 ? "var(--hero-b)" : "#ffffff",
      })),
    [],
  );
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="bg-grid mask-radial absolute inset-0 opacity-50" />
      <div
        className="blob-morph absolute -top-40 -left-40 h-[22rem] w-[22rem] opacity-50 blur-[70px] sm:h-[34rem] sm:w-[34rem] sm:blur-[110px]"
        style={{ background: "var(--hero-a)" }}
      />
      <div
        className="blob-morph absolute top-24 right-[-10rem] h-[24rem] w-[24rem] opacity-45 blur-[70px] [animation-delay:-5s] sm:h-[38rem] sm:w-[38rem] sm:blur-[120px]"
        style={{ background: "var(--hero-b)" }}
      />
      <div
        className="blob-morph absolute bottom-[-12rem] left-1/3 hidden h-[26rem] w-[26rem] opacity-30 blur-[120px] [animation-delay:-10s] sm:block"
        style={{ background: "var(--hero-c)" }}
      />
      {sparks.map((s, i) => (
        <span
          key={i}
          className="particle absolute hidden rounded-full sm:block"
          style={
            {
              left: s.left,
              top: s.top,
              width: s.size,
              height: s.size,
              background: s.color,
              boxShadow: `0 0 10px ${s.color}`,
              "--dur": s.dur,
              "--delay": s.delay,
              "--dx": s.dx,
            } as React.CSSProperties
          }
        />
      ))}
      <div className="noise absolute inset-0 hidden opacity-[0.06] mix-blend-overlay sm:block" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" />
    </div>
  );
}

export function Hero() {
  const [active, setActive] = React.useState(0);
  const theme = projects[active].theme;
  // Background animations stop once the hero is scrolled away, so they don't compete with scrolling.
  const ref = React.useRef<HTMLElement>(null);
  const inView = useInView(ref, { margin: "100px 0px" });

  return (
    <section
      ref={ref}
      data-paused={inView ? undefined : ""}
      className="hero-theme relative isolate overflow-hidden px-4 pt-[5.5rem] pb-12 sm:pt-40 sm:pb-16"
      style={{ "--hero-a": theme.a, "--hero-b": theme.b, "--hero-c": theme.c } as React.CSSProperties}
    >
      <Backdrop />
      <div className="mx-auto flex max-w-7xl flex-col text-center lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-10 lg:text-left">
        {/* On phones these items join the column around the slider; on desktop they stack on the left. */}
        <div className="contents min-w-0 lg:block">
          <motion.a
            href="#contact"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
            className="group order-1 mx-auto hidden max-w-full items-center gap-2 rounded-full sm:inline-flex lg:mx-0 border border-white/10 bg-white/[0.04] py-1 pr-3 pl-1 text-xs text-muted-foreground backdrop-blur transition-colors hover:border-white/20 hover:text-foreground sm:text-sm"
          >
            <span className="relative flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-2.5 py-0.5 text-emerald-300">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
              </span>
              Open
            </span>
            <span className="truncate">Taking new projects for 2027</span>
            <ArrowRight className="size-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
          </motion.a>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.1 }}
            className="order-2 font-display text-[1.95rem] leading-[1.08] font-semibold tracking-[-0.035em] text-balance sm:mt-8 sm:text-6xl lg:text-[3.5rem] xl:text-[4rem]"
          >
            We design and build <RotatingWord /> <span className="text-foreground/90">that grow</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.25 }}
            className="order-5 mx-auto mt-6 max-w-xl text-[0.95rem] text-pretty text-muted-foreground sm:text-lg lg:order-none lg:mx-0"
          >
            A web and mobile app development company from Kanyakumari, India. Swipe through apps and websites we
            built that people use every day, then let&apos;s build yours.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease, delay: 0.4 }}
            className="order-4 mt-6 flex items-center justify-center gap-3 sm:mt-10 lg:justify-start"
          >
            <a
              href="#contact"
              className="group inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold text-[#0b0b12] shadow-[0_10px_40px_-10px_var(--hero-c)] transition-transform hover:-translate-y-0.5 sm:h-13 sm:px-7 sm:text-base"
              style={{ background: "linear-gradient(120deg, var(--hero-c), #ffffff)" }}
            >
              Start your project
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#showcase"
              className="inline-flex h-11 items-center rounded-full border border-white/15 bg-white/[0.04] px-5 text-sm font-semibold backdrop-blur transition-colors hover:bg-white/10 sm:h-13 sm:px-7 sm:text-base"
            >
              See live projects
            </a>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease, delay: 0.6 }}
            className="order-6 mt-7 hidden flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground sm:flex lg:justify-start"
          >
            <li className="flex items-center gap-1.5">
              <MapPin className="size-3.5 text-[var(--hero-c)]" aria-hidden /> Kanyakumari, India
            </li>
            <li className="flex items-center gap-1.5">
              <ShieldCheck className="size-3.5 text-[var(--hero-c)]" aria-hidden /> {projects.length} products live
            </li>
            <li className="flex items-center gap-1.5">
              <Sparkles className="size-3.5 text-[var(--hero-c)]" aria-hidden /> Clients in India and abroad
            </li>
          </motion.ul>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.15 }}
          className="order-3 mx-auto mt-5 w-full min-w-0 max-w-2xl sm:mt-12 lg:mt-0 lg:max-w-none"
        >
          <HeroSlider onIndexChange={setActive} visible={inView} />
        </motion.div>
      </div>
    </section>
  );
}
