import { PauseOffscreen } from "@/components/motion/pause-offscreen";

const tech = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "React Native",
  "Flutter",
  "PostgreSQL",
  "Prisma",
  "Tailwind CSS",
  "AWS",
  "Docker",
  "GraphQL",
  "Redis",
  "Firebase",
  "Stripe",
  "OpenAI & Claude APIs",
];

export function TechMarquee() {
  const items = [...tech, ...tech];
  return (
    <section aria-label="Technologies we use" className="relative py-10">
      <p className="text-center text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">
        Built with a modern, proven stack
      </p>
      <PauseOffscreen className="mask-fade-x group relative mt-6 flex overflow-hidden">
        <ul className="animate-marquee flex shrink-0 gap-4 pr-4 group-hover:[animation-play-state:paused]">
          {items.map((t, i) => (
            <li
              key={`${t}-${i}`}
              aria-hidden={i >= tech.length}
              className="rounded-full border border-white/[0.08] bg-white/[0.02] px-5 py-2 text-sm whitespace-nowrap text-muted-foreground"
            >
              {t}
            </li>
          ))}
        </ul>
      </PauseOffscreen>
    </section>
  );
}
