"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/layout/brand-mark";
import { cn } from "@/lib/utils";

const links = [
  { href: "/about", label: "About" },
  { href: "/destinations", label: "Destinations" },
  { href: "/journeys", label: "Journeys" },
  { href: "/stays", label: "Stays" },
  { href: "/gallery", label: "Gallery" },
];

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader({ transparent = false }: { transparent?: boolean }) {
  const pathname = usePathname();
  const onHero = transparent && pathname === "/";
  const onEnquire = pathname.startsWith("/enquire");

  return (
    <header
      className={cn(
        "absolute inset-x-0 top-0 z-50 overflow-x-clip",
        onHero
          ? "bg-transparent"
          : "border-b border-white/10 bg-background/70 backdrop-blur-md",
      )}
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center justify-between gap-3">
          <Link href="/" className="group flex min-w-0 shrink items-center gap-2">
            <BrandMark className="size-8 shrink-0 transition group-hover:text-primary" />
            <span className="type-card truncate text-base sm:text-lg md:text-xl">
              Lisa Safaris
            </span>
          </Link>

          <Link
            href="/enquire"
            className={cn(
              "type-nav group inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3 py-2 transition duration-200 sm:gap-2 sm:px-3.5",
              onEnquire
                ? "border-primary/40 bg-primary/15 text-primary"
                : onHero
                  ? "border-white/25 bg-white/10 text-white backdrop-blur-md hover:border-white/40 hover:bg-white/15"
                  : "border-white/15 bg-white/5 text-foreground/85 hover:border-primary/40 hover:bg-primary/10 hover:text-primary",
            )}
          >
            <span className="size-1.5 shrink-0 rounded-full bg-primary shadow-[0_0_10px_rgb(196_120_58/0.8)]" />
            <span className="sm:hidden">Enquire</span>
            <span className="hidden sm:inline">Plan a safari</span>
            <ArrowUpRight className="size-3.5 shrink-0 opacity-70 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
          </Link>
        </div>

        <div className="relative min-w-0">
          <div
            aria-hidden
            className={cn(
              "pointer-events-none absolute inset-y-0 left-0 z-10 w-6 bg-gradient-to-r to-transparent",
              onHero ? "from-black/50" : "from-background/90",
            )}
          />
          <div
            aria-hidden
            className={cn(
              "pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l to-transparent",
              onHero ? "from-black/50" : "from-background/90",
            )}
          />

          <nav
            aria-label="Primary"
            className="flex w-full min-w-0 snap-x snap-mandatory items-center gap-x-4 overflow-x-auto overscroll-x-contain pb-0.5 scrollbar-none sm:gap-x-5 lg:justify-center lg:overflow-visible"
          >
            {links.map((link) => {
              const active = isActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "type-nav relative shrink-0 snap-start pb-1 transition first:pl-1 last:pr-4",
                    active
                      ? "text-primary"
                      : "text-foreground/70 hover:text-foreground",
                  )}
                >
                  {link.label}
                  <span
                    className={cn(
                      "absolute inset-x-0 -bottom-0.5 h-px origin-left bg-primary transition-transform duration-300",
                      active ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
