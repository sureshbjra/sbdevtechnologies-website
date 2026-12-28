"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { LogoLockup } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  const pathname = usePathname();
  const pendingHash = React.useRef<string | null>(null);

  // Lock page scroll while the phone menu is open. The lock goes on <html>, not <body>:
  // <html> has overflow-x: clip, so a lock on <body> never reaches the page scroller and the
  // page kept scrolling behind the menu.
  React.useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      root.style.overflow = prev;
    };
  }, [open]);

  // After the menu closes (and the lock is gone), scroll to the section that was tapped.
  React.useEffect(() => {
    if (open || !pendingHash.current) return;
    const id = pendingHash.current;
    pendingHash.current = null;
    const frame = requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (!el) return;
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      history.replaceState(null, "", `#${id}`);
    });
    return () => cancelAnimationFrame(frame);
  }, [open]);

  // Close the menu if the screen grows to desktop size while it is open.
  React.useEffect(() => {
    if (!open) return;
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [open]);

  function onMenuLink(e: React.MouseEvent<HTMLAnchorElement>, href: string) {
    const [path, hash] = href.split("#");
    if (hash && (path === "" || path === pathname)) {
      e.preventDefault();
      pendingHash.current = hash;
    }
    setOpen(false);
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "flex w-full max-w-5xl items-center justify-between rounded-full border px-3 py-2 transition-all duration-500",
          scrolled
            ? "glass border-white/10 shadow-[0_8px_40px_-12px_rgb(0_0_0/0.6)]"
            : "border-transparent bg-transparent",
        )}
        aria-label="Main"
      >
        <Link href="/" className="flex items-center gap-2.5 pl-2" aria-label={`${site.name} home`}>
          <LogoLockup />
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {site.nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:bg-white/[0.06] hover:text-foreground"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Button asChild size="sm" className="hidden sm:inline-flex">
            <a href="/#contact">
              Start a project <ArrowUpRight />
            </a>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 top-0 -z-10 overflow-y-auto overscroll-contain bg-background/95 backdrop-blur-xl md:hidden"
          >
            <motion.ul
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } } }}
              className="flex min-h-full flex-col justify-center gap-2 px-8 pt-24 pb-10"
            >
              {[...site.nav, { label: "Contact", href: "/#contact" }].map((item) => (
                <motion.li
                  key={item.href}
                  variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}
                >
                  <a
                    href={item.href}
                    onClick={(e) => onMenuLink(e, item.href)}
                    className="block py-3 font-display text-4xl font-semibold tracking-tight"
                  >
                    {item.label}
                  </a>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
