"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/about", label: "About" },
  { href: "/destinations", label: "Destinations" },
  { href: "/journeys", label: "Journeys" },
  { href: "/stays", label: "Stays" },
  { href: "/gallery", label: "Gallery" },
];

function ElephantMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 40"
      fill="none"
      aria-hidden
      className={cn("text-foreground", className)}
    >
      <path
        d="M8 28c2-10 10-18 22-18 8 0 14 3 18 8 2 2 5 3 8 2v6c-4 1-7 0-9-2-3 5-9 8-17 8-10 0-18-5-20-12z"
        fill="currentColor"
        opacity="0.92"
      />
      <path
        d="M48 20c4 1 7 4 8 8"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <circle cx="26" cy="18" r="1.6" fill="#0a0908" />
    </svg>
  );
}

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
        "absolute inset-x-0 top-0 z-50",
        onHero
          ? "bg-transparent"
          : "border-b border-white/10 bg-background/70 backdrop-blur-md",
      )}
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="group flex shrink-0 items-center gap-2">
            <ElephantMark className="h-5 w-8 transition group-hover:text-primary" />
            <span className="type-card text-lg sm:text-xl">
              Lisa Safaris
            </span>
          </Link>

          <Link
            href="/enquire"
            className={cn(
              "type-nav group inline-flex items-center gap-2 rounded-full border px-3.5 py-2 transition duration-200",
              onEnquire
                ? "border-primary/40 bg-primary/15 text-primary"
                : onHero
                  ? "border-white/25 bg-white/10 text-white backdrop-blur-md hover:border-white/40 hover:bg-white/15"
                  : "border-white/15 bg-white/5 text-foreground/85 hover:border-primary/40 hover:bg-primary/10 hover:text-primary",
            )}
          >
            <span className="size-1.5 rounded-full bg-primary shadow-[0_0_10px_rgb(196_120_58/0.8)]" />
            Plan a safari
            <ArrowUpRight className="size-3.5 opacity-70 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
          </Link>
        </div>

        <nav
          aria-label="Primary"
          className="flex items-center gap-x-5 gap-y-2 overflow-x-auto scrollbar-none sm:justify-start lg:absolute lg:left-1/2 lg:top-5 lg:-translate-x-1/2 lg:overflow-visible"
        >
          {links.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "type-nav relative shrink-0 pb-1 transition",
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
    </header>
  );
}
