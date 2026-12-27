"use client";

import * as React from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

const faqs = [
  {
    q: "How much does an app cost?",
    a: "It depends on the features. After a short call we send a fixed quote with a clear scope, so you know the full cost before any work starts.",
  },
  {
    q: "How long does it take?",
    a: "A focused first version usually takes a few weeks to a few months. You'll get a timeline with milestones and a working demo every week.",
  },
  {
    q: "Do you work with clients outside India?",
    a: "Yes. We work with clients around the world and plan calls and updates around your time zone. We can sign an NDA before you share your idea.",
  },
  {
    q: "Who owns the code?",
    a: "You do. The source code, designs, domains and cloud accounts are handed over to you in full.",
  },
  {
    q: "Can you take over an existing app?",
    a: "Yes. We review the code first, tell you honestly what we find, and then fix, improve or extend it.",
  },
  {
    q: "Do you offer support after launch?",
    a: "Yes. Monthly support plans cover updates, monitoring, security patches and new features.",
  },
];

export function Faq() {
  const [open, setOpen] = React.useState<number | null>(0);

  return (
    <section id="faq" className="relative px-4 py-24 sm:py-32">
      <SectionHeading eyebrow="FAQ" title="Questions, answered" />
      <Reveal className="mx-auto mt-14 max-w-3xl divide-y divide-white/[0.08] rounded-3xl border border-white/[0.08] bg-white/[0.02]">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          const id = `faq-${i}`;
          return (
            <div key={f.q}>
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={id}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full cursor-pointer items-center justify-between gap-6 px-6 py-5 text-left font-medium transition-colors hover:text-foreground sm:px-8"
                >
                  {f.q}
                  <Plus
                    className={cn(
                      "size-5 shrink-0 text-muted-foreground transition-transform duration-300",
                      isOpen && "rotate-45 text-foreground",
                    )}
                  />
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen ? (
                  <motion.div
                    id={id}
                    role="region"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-6 text-sm leading-relaxed text-muted-foreground sm:px-8">{f.a}</p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          );
        })}
      </Reveal>
    </section>
  );
}
