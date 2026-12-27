import { GithubIcon, LinkedinIcon, LogoLockup, XIcon } from "@/components/icons";
import Link from "next/link";
import { landingPages } from "@/lib/locations";
import { site } from "@/lib/site";

export function Footer() {
  const socials = [
    { href: site.social.github, label: "GitHub", Icon: GithubIcon },
    { href: site.social.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
    { href: site.social.x, label: "X", Icon: XIcon },
  ].filter((s) => s.href);

  return (
    <footer className="relative border-t border-white/[0.06] px-4 pt-16 pb-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-sm">
          <LogoLockup />
          <p className="mt-4 text-sm text-muted-foreground">{site.description}</p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-10 text-sm sm:grid-cols-3">
          <div>
            <p className="font-medium">Company</p>
            <ul className="mt-4 space-y-3 text-muted-foreground">
              {site.nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="transition-colors hover:text-foreground">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-medium">Areas we serve</p>
            <ul className="mt-4 space-y-3 text-muted-foreground">
              {landingPages.map((p) => (
                <li key={p.slug}>
                  <Link href={`/${p.slug}`} className="transition-colors hover:text-foreground">
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-medium">Contact</p>
            <ul className="mt-4 space-y-3 text-muted-foreground">
              <li>
                <a href={`mailto:${site.email}`} className="transition-colors hover:text-foreground">
                  {site.email}
                </a>
              </li>
              {site.phone ? (
                <li>
                  <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="transition-colors hover:text-foreground">
                    {site.phone}
                  </a>
                </li>
              ) : null}
              <li>{site.location}</li>
            </ul>
          </div>
        </nav>
      </div>

      <div className="mx-auto mt-14 flex max-w-6xl flex-col-reverse items-center justify-between gap-6 border-t border-white/[0.06] pt-8 text-xs text-muted-foreground sm:flex-row">
        <p>
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
        <ul className="flex items-center gap-2">
          {socials.map(({ href, label, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="grid size-9 place-items-center rounded-full border border-white/10 transition-colors hover:border-white/25 hover:text-foreground"
              >
                <Icon className="size-4" />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <p
        aria-hidden
        className="pointer-events-none mt-10 bg-gradient-to-b from-white/[0.08] to-transparent bg-clip-text text-center font-display text-[18vw] leading-none font-bold tracking-tighter text-transparent select-none"
      >
        SB DEV
      </p>
    </footer>
  );
}
