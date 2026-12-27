import { Clock, Globe2, Handshake, Lock, MessageSquare, Gauge, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { Stagger, StaggerItem } from "@/components/motion/reveal";

const reasons: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: MessageSquare, title: "Talk to the builders", text: "No middlemen. You work directly with the developers on your product." },
  { icon: Globe2, title: "Works in your time zone", text: "We plan calls and updates around clients in the US, UK, Europe, Australia and the Middle East." },
  { icon: Handshake, title: "Clear, fixed quotes", text: "A scope and price agreed up front, with no hidden costs." },
  { icon: Lock, title: "You own everything", text: "Full source code, designs and accounts are yours, with NDAs on request." },
  { icon: Gauge, title: "Fast and reliable", text: "Performance, security and testing are part of every build, not an extra." },
  { icon: Clock, title: "Here after launch", text: "Support plans that keep your app updated, secure and growing." },
];

export function WhyUs() {
  return (
    <section className="relative px-4 py-24 sm:py-32">
      <SectionHeading
        eyebrow="Why SB Dev"
        title={
          <>
            A partner, <span className="text-gradient">not just a vendor</span>
          </>
        }
      />
      <Stagger className="mx-auto mt-16 grid max-w-6xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reasons.map((r) => (
          <StaggerItem key={r.title}>
            <SpotlightCard className="h-full p-6">
              <r.icon className="size-5 text-brand-2" />
              <h3 className="mt-4 font-semibold tracking-tight">{r.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{r.text}</p>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
