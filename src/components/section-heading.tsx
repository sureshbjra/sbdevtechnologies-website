import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  className?: string;
}) {
  return (
    <Reveal className={cn("mx-auto max-w-2xl text-center", className)}>
      <Badge>
        <span className="size-1.5 rounded-full bg-brand-2 shadow-[0_0_10px_var(--brand-2)]" />
        {eyebrow}
      </Badge>
      <h2 className="mt-5 font-display text-3xl font-semibold tracking-tight text-balance sm:text-5xl">{title}</h2>
      {description ? (
        <p className="mt-4 text-base text-pretty text-muted-foreground sm:text-lg">{description}</p>
      ) : null}
    </Reveal>
  );
}
