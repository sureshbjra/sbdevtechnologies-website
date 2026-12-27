"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, CircleCheck, LoaderCircle, Mail, MapPin } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { budgets, contactSchema, projectTypes, type ContactInput } from "@/lib/contact-schema";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

function FieldError({ message }: { message?: string }) {
  return message ? <p className="mt-1.5 text-xs text-destructive">{message}</p> : null;
}

function ChipGroup<T extends string>({
  name,
  options,
  value,
  onChange,
}: {
  name: string;
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div role="radiogroup" aria-label={name} className="flex flex-wrap gap-2">
      {options.map((o) => {
        const active = o === value;
        return (
          <button
            key={o}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o)}
            className={cn(
              "relative cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors",
              active
                ? "border-transparent text-primary-foreground"
                : "border-white/10 text-muted-foreground hover:border-white/25 hover:text-foreground",
            )}
          >
            {active ? (
              <motion.span
                layoutId={`chip-${name}`}
                className="absolute inset-0 rounded-full bg-primary"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            ) : null}
            <span className="relative">{o}</span>
          </button>
        );
      })}
    </div>
  );
}

export function Contact() {
  const [status, setStatus] = React.useState<"idle" | "sent">("idle");
  const [serverError, setServerError] = React.useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { projectType: "Web app", budget: "Not sure yet", company: "", website: "" },
  });

  async function onSubmit(values: ContactInput) {
    setServerError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) throw new Error(json.error ?? "Something went wrong.");
      setStatus("sent");
      reset();
    } catch (e) {
      setServerError(e instanceof Error ? e.message : "Something went wrong.");
    }
  }

  return (
    <section id="contact" className="relative overflow-hidden px-4 py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-1/2 h-[30rem] w-[60rem] -translate-x-1/2 translate-y-1/2 rounded-full bg-brand-1/25 blur-[140px]" />
      </div>

      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <Reveal>
          <Badge>
            <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_var(--color-emerald-400)]" />
            Usually replies within one business day
          </Badge>
          <h2 className="mt-5 font-display text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
            Let&apos;s build <span className="text-gradient">something great</span>
          </h2>
          <p className="mt-5 max-w-md text-pretty text-muted-foreground sm:text-lg">
            Share your idea, even if it&apos;s just a rough one. We&apos;ll reply with questions, a plan and a fixed
            quote.
          </p>

          <div className="mt-10 space-y-4">
            <a
              href={`mailto:${site.email}`}
              className="group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 transition-colors hover:border-white/20"
            >
              <span className="grid size-11 place-items-center rounded-xl bg-white/[0.06]">
                <Mail className="size-5" />
              </span>
              <span>
                <span className="block text-xs text-muted-foreground">Email</span>
                <span className="font-medium">{site.email}</span>
              </span>
            </a>
            <div className="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4">
              <span className="grid size-11 place-items-center rounded-xl bg-white/[0.06]">
                <MapPin className="size-5" />
              </span>
              <span>
                <span className="block text-xs text-muted-foreground">Based in</span>
                <span className="font-medium">{site.location}, working worldwide</span>
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative rounded-3xl border border-white/10 bg-card/60 p-6 backdrop-blur-xl sm:p-8">
            <AnimatePresence mode="wait">
              {status === "sent" ? (
                <motion.div
                  key="sent"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex min-h-[28rem] flex-col items-center justify-center text-center"
                  role="status"
                >
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", delay: 0.1 }}
                    className="grid size-16 place-items-center rounded-full bg-emerald-400/15 text-emerald-300"
                  >
                    <CircleCheck className="size-8" />
                  </motion.span>
                  <h3 className="mt-6 text-2xl font-semibold tracking-tight">Message sent</h3>
                  <p className="mt-2 max-w-sm text-muted-foreground">
                    Thanks for reaching out. We&apos;ll get back to you within one business day.
                  </p>
                  <Button variant="outline" className="mt-8" onClick={() => setStatus("idle")}>
                    Send another message
                  </Button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="space-y-6"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="name">Your name</Label>
                      <Input id="name" autoComplete="name" className="mt-2" aria-invalid={!!errors.name} {...register("name")} />
                      <FieldError message={errors.name?.message} />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        autoComplete="email"
                        className="mt-2"
                        aria-invalid={!!errors.email}
                        {...register("email")}
                      />
                      <FieldError message={errors.email?.message} />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="company">
                      Company <span className="text-muted-foreground">(optional)</span>
                    </Label>
                    <Input id="company" autoComplete="organization" className="mt-2" {...register("company")} />
                  </div>

                  <div>
                    <p className="mb-3 text-sm font-medium text-foreground/90">What do you need?</p>
                    <ChipGroup
                      name="projectType"
                      options={projectTypes}
                      value={watch("projectType")}
                      onChange={(v) => setValue("projectType", v, { shouldValidate: true })}
                    />
                  </div>

                  <div>
                    <p className="mb-3 text-sm font-medium text-foreground/90">Budget</p>
                    <ChipGroup
                      name="budget"
                      options={budgets}
                      value={watch("budget")}
                      onChange={(v) => setValue("budget", v, { shouldValidate: true })}
                    />
                  </div>

                  <div>
                    <Label htmlFor="message">About your project</Label>
                    <Textarea
                      id="message"
                      className="mt-2"
                      placeholder="What are you building, who is it for, and when do you want to launch?"
                      aria-invalid={!!errors.message}
                      {...register("message")}
                    />
                    <FieldError message={errors.message?.message} />
                  </div>

                  {/* Honeypot field, hidden from people */}
                  <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                    <label htmlFor="website">Website</label>
                    <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
                  </div>

                  {serverError ? (
                    <p role="alert" className="rounded-xl border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm">
                      {serverError}{" "}
                      <a className="underline" href={`mailto:${site.email}`}>
                        {site.email}
                      </a>
                    </p>
                  ) : null}

                  <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <>
                        <LoaderCircle className="animate-spin" /> Sending
                      </>
                    ) : (
                      <>
                        Send message <ArrowRight />
                      </>
                    )}
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
