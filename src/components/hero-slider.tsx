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
function useIsSmall() {
  const [small, setSmall] = React.useState(false);
  React.useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px), (pointer: coarse)");
    const update = () => setSmall(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return small;
}

export function HeroSlider({
  onIndexChange,
  visible = true,
}: {
  onIndexChange?: (index: number) => void;
  /** False while the hero is scrolled off screen: auto-play waits until it comes back. */
  visible?: boolean;
}) {
  const reduce = useReducedMotion();
  // Phones get a lighter slide: transform and opacity only, no blur or deep 3D.
  const small = useIsSmall();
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

  React.useEffect(() => {
    onIndexChange?.(index);
  }, [index, onIndexChange]);

  const auto = playing && !paused && !reduce && visible;
  // Coming back on screen restarts the current slide's timer and progress bar.
  React.useEffect(() => {
    if (visible) setProgressKey((k) => k + 1);
  }, [visible]);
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
    enter: (d: number) =>
      reduce
        ? { opacity: 0 }
        : small
          ? { opacity: 0, x: `${d * 24}%`, scale: 0.94 }
          : { opacity: 0, x: `${d * 38}%`, rotateY: d * -38, z: -220, scale: 0.86, filter: "blur(6px)" },
    center: small
      ? { opacity: 1, x: "0%", scale: 1 }
      : { opacity: 1, x: "0%", rotateY: 0, z: 0, scale: 1, filter: "blur(0px)" },
    exit: (d: number) =>
      reduce
        ? { opacity: 0 }
        : small
          ? { opacity: 0, x: `${d * -24}%`, scale: 0.94 }
          : { opacity: 0, x: `${d * -38}%`, rotateY: d * 38, z: -220, scale: 0.86, filter: "blur(6px)" },
  };
  const caption = small
    ? { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }
    : { hidden: { opacity: 0, y: 14, filter: "blur(6px)" }, show: { opacity: 1, y: 0, filter: "blur(0px)" } };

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
      {/* Colour wash in the active site's colours */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[3rem] opacity-50 blur-[50px] sm:-inset-12 sm:opacity-60 sm:blur-[80px]"
        style={{ background: "radial-gradient(60% 60% at 30% 40%, var(--hero-a), transparent 70%), radial-gradient(50% 50% at 75% 70%, var(--hero-b), transparent 70%)" }}
      />

      <div className="[perspective:1600px]" onPointerMove={onMove}>
        <motion.div style={reduce || small ? undefined : { rotateX: rx, rotateY: ry }} className="relative [transform-style:preserve-3d]">
          {/* The stage takes its height from a hidden copy of one slide, and the real slides sit on top of it,
            so the height is the same for every project and never jumps while slides change. */}
          <div className="relative [transform-style:preserve-3d]">
          <div aria-hidden className="invisible pr-[13%] pb-[9%]">
            <BrowserMock project={projects[0]} sizes="(min-width: 1024px) 600px, 92vw" />
          </div>
          <AnimatePresence initial={false} custom={dir}>
            <motion.div
              key={project.slug}
              custom={dir}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={small ? { duration: 0.55, ease } : { duration: 0.9, ease }}
              drag={reduce ? false : "x"}
              dragDirectionLock
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.25}
              onDragEnd={onDragEnd}
              className="absolute inset-0 cursor-grab touch-pan-y will-change-transform [transform-style:preserve-3d] active:cursor-grabbing"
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
                  initial={reduce ? { opacity: 0 } : { y: 60, opacity: 0, rotate: 8 }}
                  animate={{ y: 0, opacity: 1, rotate: 0 }}
                  transition={{ delay: 0.35, type: "spring", stiffness: 120, damping: 14 }}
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
          </div>
        </motion.div>
      </div>

      {/* Caption and controls */}
      <div className="mt-3 flex items-end justify-between gap-3 sm:mt-6 sm:gap-4">
        {/* One fixed-height cell: old and new captions overlap, so the height never changes between slides. */}
        <div className="grid h-[4.35rem] min-w-0 flex-1 overflow-hidden text-left sm:h-[5.5rem]" aria-live="polite">
          <AnimatePresence initial={false}>
            <motion.div
              key={project.slug}
              className="[grid-area:1/1] min-w-0"
              initial="hidden"
              animate="show"
              exit="hidden"
              transition={{ staggerChildren: 0.06, delayChildren: 0.12 }}
            >
              <motion.p variants={caption} className="truncate text-[11px] tracking-[0.14em] text-[var(--hero-c)] uppercase">
                {project.kicker}
              </motion.p>
              <motion.p variants={caption} className="mt-0.5 truncate font-display text-lg font-semibold sm:mt-1 sm:text-2xl">
                {project.title}
              </motion.p>
              <motion.p variants={caption} className="truncate text-sm text-muted-foreground">
                {project.tagline} · <span className="text-foreground/70">{hostOf(project.liveUrl)}</span>
              </motion.p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous project"
            className="grid size-9 place-items-center sm:size-10 rounded-full border border-white/15 bg-white/[0.04] transition-colors hover:bg-white/10"
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next project"
            className="grid size-9 place-items-center sm:size-10 rounded-full border border-white/15 bg-white/[0.04] transition-colors hover:bg-white/10"
          >
            <ChevronRight className="size-4" />
          </button>
          {!reduce && (
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? "Pause auto-play" : "Play auto-play"}
              className="grid size-9 place-items-center sm:size-10 rounded-full border border-white/15 bg-white/[0.04] transition-colors hover:bg-white/10"
            >
              {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
            </button>
          )}
        </div>
      </div>

      {/* Progress dots */}
      <div className="mt-3 flex gap-2 sm:mt-5" role="tablist" aria-label="Choose a project">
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
                className="absolute inset-y-0 left-0 rounded-full"
                style={{ background: "linear-gradient(90deg, var(--hero-b), var(--hero-c))" }}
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
