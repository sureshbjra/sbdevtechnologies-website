import Image from "next/image";
import { Lock } from "lucide-react";
import { hostOf, type Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

/** A browser window with the desktop screenshot. */
export function BrowserMock({
  project,
  className,
  sizes = "(min-width: 1024px) 560px, 100vw",
  priority,
}: {
  project: Project;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-white/15 bg-[#0d0d16] shadow-[0_30px_80px_-20px_rgb(0_0_0/0.7)]",
        className,
      )}
    >
      <div className="flex items-center gap-3 border-b border-white/10 bg-white/[0.04] px-3 py-2">
        <div className="flex gap-1.5" aria-hidden>
          <span className="size-2 rounded-full bg-[#ff5f57]" />
          <span className="size-2 rounded-full bg-[#febc2e]" />
          <span className="size-2 rounded-full bg-[#28c840]" />
        </div>
        <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-full bg-white/5 px-2.5 py-0.5 text-[10px] text-white/60">
          <Lock className="size-2.5 shrink-0" aria-hidden />
          <span className="truncate">{hostOf(project.liveUrl)}</span>
        </div>
      </div>
      <div className="group/shot relative aspect-[16/10] overflow-hidden">
        <Image
          src={project.image.src}
          alt={project.image.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover object-top transition-transform duration-700 ease-out group-hover/shot:scale-[1.04]"
        />
      </div>
    </div>
  );
}

/** A phone with the mobile screenshot. */
export function PhoneMock({ project, className }: { project: Project; className?: string }) {
  return (
    <div
      className={cn(
        "relative rounded-[1.6rem] border border-white/20 bg-[#0a0a10] p-1.5 shadow-[0_30px_60px_-15px_rgb(0_0_0/0.8)]",
        className,
      )}
    >
      <div className="relative aspect-[390/796] overflow-hidden rounded-[1.2rem]">
        <Image src={project.mobile.src} alt={project.mobile.alt} fill sizes="180px" className="object-cover object-top" />
        <span aria-hidden className="absolute top-1.5 left-1/2 h-3 w-12 -translate-x-1/2 rounded-full bg-black/90" />
      </div>
    </div>
  );
}

/** Laptop-style browser with a phone in front, for ad-style banners. */
export function DeviceDuo({ project, className }: { project: Project; className?: string }) {
  return (
    <div className={cn("relative pr-[14%] pb-[8%]", className)}>
      <BrowserMock project={project} sizes="(min-width: 1024px) 480px, 80vw" />
      <PhoneMock project={project} className="absolute right-0 bottom-0 w-[26%]" />
    </div>
  );
}
