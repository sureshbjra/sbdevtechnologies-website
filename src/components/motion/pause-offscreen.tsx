"use client";

import * as React from "react";
import { useInView } from "motion/react";

/**
 * Wraps a section with endless CSS animations (marquees) and pauses them while it is off screen,
 * so they don't keep the phone busy while the visitor scrolls elsewhere.
 */
export function PauseOffscreen({ children, ...props }: React.ComponentProps<"div">) {
  const ref = React.useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "100px 0px" });
  return (
    <div ref={ref} data-paused={inView ? undefined : ""} {...props}>
      {children}
    </div>
  );
}
