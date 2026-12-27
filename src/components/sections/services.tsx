import {
  Bot,
  Cloud,
  Globe,
  LayoutDashboard,
  Palette,
  Radar,
  Smartphone,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

type Service = { icon: LucideIcon; title: string; text: string; tags: string[]; className?: string };

const services: Service[] = [
  {
    icon: Globe,
    title: "Web app development",
    text: "Fast, SEO-friendly web apps and customer portals built on Next.js and TypeScript, ready to scale from day one.",
    tags: ["Next.js", "React", "Node.js"],
    className: "md:col-span-2",
  },
  {
    icon: Smartphone,
    title: "Mobile apps",
    text: "Android and iOS apps that feel native, with offline support, push notifications and smooth animations.",
    tags: ["React Native", "Flutter"],
  },
  {
    icon: Radar,
    title: "Real-time & GPS platforms",
    text: "Live tracking, dispatch and booking systems with maps, sockets and instant updates.",
    tags: ["Maps", "WebSockets", "Push"],
  },
  {
    icon: LayoutDashboard,
    title: "Admin dashboards & SaaS",
    text: "Clear dashboards with roles, analytics, reports and billing, so your team can run the business in one place.",
    tags: ["Analytics", "RBAC", "Payments"],
    className: "md:col-span-2",
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    text: "Secure AWS setups, CI/CD, backups and monitoring that keep your app online.",
    tags: ["AWS", "Docker", "CI/CD"],
  },
  {
    icon: Bot,
    title: "AI features",
    text: "Chatbots, smart search and automation built on leading AI models, added to the product you already have.",
    tags: ["LLMs", "RAG", "Automation"],
  },
  {
    icon: Palette,
    title: "UI/UX design",
    text: "Modern, clean interfaces and prototypes your users understand at first glance.",
    tags: ["Figma", "Design systems"],
  },
  {
    icon: Wrench,
    title: "Support & growth",
    text: "Ongoing updates, performance tuning and new features after launch. We stay with you.",
    tags: ["Maintenance", "SLA"],
    className: "md:col-span-3",
  },
];

export function Services() {
  return (
    <section id="services" className="relative px-4 py-24 sm:py-32">
      <SectionHeading
        eyebrow="What we do"
        title={
          <>
            Everything you need to <span className="text-gradient">ship your product</span>
          </>
        }
        description="One team for design, development, launch and support. You talk to the people who write the code."
      />

      <Stagger className="mx-auto mt-16 grid max-w-6xl gap-4 md:grid-cols-3">
        {services.map((s) => (
          <StaggerItem key={s.title} className={cn(s.className)}>
            <SpotlightCard className="group h-full p-7">
              <div className="flex items-start justify-between">
                <span className="grid size-12 place-items-center rounded-2xl border border-white/10 bg-gradient-to-br from-brand-1/25 to-brand-2/10 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
                  <s.icon className="size-5 text-foreground" />
                </span>
              </div>
              <h3 className="mt-6 text-lg font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {s.tags.map((t) => (
                  <li key={t} className="rounded-full bg-white/[0.04] px-2.5 py-1 text-xs text-muted-foreground">
                    {t}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
