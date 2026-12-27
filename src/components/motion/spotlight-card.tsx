"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

/** A card whose border and background light up under the cursor. */
export function SpotlightCard({ className, children, ...props }: React.ComponentProps<"div">) {
  const ref = React.useRef<HTMLDivElement>(null);

  function onPointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--y", `${e.clientY - rect.top}px`);
  }

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      className={cn(
        "spotlight rounded-3xl border border-white/[0.08] bg-gradient-to-b from-white/[0.05] to-white/[0.01]",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
