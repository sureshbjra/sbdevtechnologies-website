import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export function Cta() {
  return (
    <section className="px-4 py-16">
      <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-white/10 px-6 py-16 text-center sm:px-16 sm:py-20">
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-br from-brand-1/30 via-background to-brand-2/20" />
        <div aria-hidden className="bg-grid mask-radial absolute inset-0 -z-10 opacity-60" />
        <h2 className="mx-auto max-w-3xl font-display text-3xl font-semibold tracking-tight text-balance sm:text-5xl">
          Have an idea? Let&apos;s turn it into a product people love.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Book a free call. No commitment, just a clear plan for your project.
        </p>
        <Button asChild size="lg" className="mt-8">
          <a href="#contact">
            Get a free quote <ArrowRight />
          </a>
        </Button>
      </Reveal>
    </section>
  );
}
