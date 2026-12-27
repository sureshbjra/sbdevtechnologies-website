"use client";

import * as React from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type PanInfo,
} from "motion/react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { BrowserMock, PhoneMock } from "@/components/device-mockup";
import { hostOf, projects } from "@/lib/projects";
import { cn } from "@/lib/utils";

const AUTOPLAY_MS = 5000;
const ease = [0.22, 1, 0.36, 1] as const;

/**
 * The first-screen banner: real live projects in device frames.
 * Swipe or drag, arrow keys, dots, hover tilt with a glow that follows the
 * pointer, auto-play that pauses on hover/focus, click to open the live site.
 */
export function HeroSlider() {
  const reduce = useReducedMotion();
  const [[index, dir], setState] = React.useState<[number, number]>([0, 1]);
  const [paused, setPaused] = React.useState(false);
  const [playing, setPlaying] = React.useState(true);
  const [progressKey, setProgressKey] = React.useState(0);
  const count = projects.length;
  const project = projects[index];

  const go = React.useCallback(
    (next: number, d: number) => {
      setState([(next + count) % count, d]);
      setProgressKey((k) => k + 1);
    },
    [count],
  );
  const next = React.useCallback(() => go(index + 1, 1), [go, index]);
  const prev = React.useCallback(() => go(index - 1, -1), [go, index]);

  const auto = playing && !paused && !reduce;
  React.useEffect(() => {
    if (!auto) return;
    const id = setTimeout(next, AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [auto, next, progressKey]);

  // Tilt and glow follow the pointer.
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [7, -7]), { stiffness: 140, damping: 18 });
  const ry = useSpring(useTransform(mx, [0, 1], [-9, 9]), { stiffness: 140, damping: 18 });
  const gx = useTransform(mx, (v) => `${v * 100}%`);
  const gy = useTransform(my, (v) => `${v * 100}%`);
  const glow = useMotionTemplate`radial-gradient(420px circle at ${gx} ${gy}, rgb(255 255 255 / 0.16), transparent 60%)`;

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  }
  function onLeave() {
    mx.set(0.5);
    my.set(0.5);
    setPaused(false);
  }
  function onDragEnd(_: unknown, info: PanInfo) {
    if (info.offset.x < -60 || info.velocity.x < -400) next();
    else if (info.offset.x > 60 || info.velocity.x > 400) prev();
  }

  const variants = {
    enter: (d: number) => ({ opacity: 0, x: reduce ? 0 : d * 80, scale: reduce ? 1 : 0.94, filter: "blur(8px)" }),
    center: { opacity: 1, x: 0, scale: 1, filter: "blur(0px)" },
    exit: (d: number) => ({ opacity: 0, x: reduce ? 0 : d * -80, scale: reduce ? 1 : 0.94, filter: "blur(8px)" }),
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Live projects by SB Dev Technologies"
      className="relative w-full select-none"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={onLeave}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") next();
        if (e.key === "ArrowLeft") prev();
      }}
    >
      {/* Colour wash that changes with the project */}
      <AnimatePresence initial={false}>
        <motion.div
          key={project.slug}
          aria-hidden
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.55 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9 }}
          className={cn(
            "pointer-events-none absolute -inset-10 -z-10 rounded-[3rem] bg-gradient-to-br blur-[90px]",
            project.banner,
          )}
        />
      </AnimatePresence>

      <div className="[perspective:1600px]" onPointerMove={onMove}>
        <motion.div style={reduce ? undefined : { rotateX: rx, rotateY: ry }} className="relative [transform-style:preserve-3d]">
          <AnimatePresence initial={false} custom={dir} mode="popLayout">
            <motion.div
              key={project.slug}
              custom={dir}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.7, ease }}
              drag={reduce ? false : "x"}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.25}
              onDragEnd={onDragEnd}
              className="relative cursor-grab touch-pan-y active:cursor-grabbing"
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${count}: ${project.title}`}
            >
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                draggable={false}
                className="group relative block pr-[13%] pb-[9%] focus-visible:outline-none"
                aria-label={`Open ${project.title} live site (opens in a new tab)`}
              >
                <div className="relative">
                  <BrowserMock
                    project={project}
                    priority={index === 0}
                    sizes="(min-width: 1024px) 600px, 92vw"
                    className="ring-1 ring-white/10 transition-shadow group-hover:ring-white/30 group-focus-visible:ring-2 group-focus-visible:ring-brand-2"
                  />
                  {!reduce && (
                    <motion.div
                      aria-hidden
                      style={{ background: glow }}
                      className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 mix-blend-overlay transition-opacity duration-300 group-hover:opacity-100"
                    />
                  )}
                </div>
                <motion.div
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.25, duration: 0.7, ease }}
                  className="absolute right-0 bottom-0 w-[25%] [transform:translateZ(60px)]"
                >
                  <PhoneMock project={project} />
                </motion.div>
                <span className="absolute top-12 left-4 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-xs font-medium text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  Visit live site <ArrowUpRight className="size-3.5" />
                </span>
              </a>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Caption and controls */}
      <div className="mt-6 flex items-end justify-between gap-4">
        <div className="min-w-0 text-left" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={project.slug}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
            >
              <p className="text-[11px] tracking-[0.16em] text-brand-2 uppercase">{project.kicker}</p>
              <p className="mt-1 truncate font-display text-xl font-semibold">{project.title}</p>
              <p className="truncate text-sm text-muted-foreground">
                {project.tagline} · <span className="text-foreground/70">{hostOf(project.liveUrl)}</span>
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous project"
            className="grid size-10 place-items-center rounded-full border border-white/15 bg-white/[0.04] transition-colors hover:bg-white/10"
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next project"
            className="grid size-10 place-items-center rounded-full border border-white/15 bg-white/[0.04] transition-colors hover:bg-white/10"
          >
            <ChevronRight className="size-4" />
          </button>
          {!reduce && (
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause auto-play" : "Play auto-play"}
              className="grid size-10 place-items-center rounded-full border border-white/15 bg-white/[0.04] transition-colors hover:bg-white/10"
            >
              {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
            </button>
          )}
        </div>
      </div>

      {/* Progress dots */}
      <div className="mt-5 flex gap-2" role="tablist" aria-label="Choose a project">
        {projects.map((p, i) => (
          <button
            key={p.slug}
            type="button"
            role="tab"
            aria-selected={i === index}
            aria-label={p.title}
            onClick={() => go(i, i > index ? 1 : -1)}
            className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/10"
          >
            {i === index && (
              <motion.span
                key={progressKey}
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-brand-1 to-brand-2"
                initial={{ width: auto ? "0%" : "100%" }}
                animate={{ width: "100%" }}
                transition={{ duration: auto ? AUTOPLAY_MS / 1000 : 0, ease: "linear" }}
              />
            )}
            {i < index && <span className="absolute inset-0 rounded-full bg-white/30" />}
          </button>
        ))}
      </div>
    </div>
  );
}
