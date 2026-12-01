"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { destinations } from "@/lib/data";
import { cn } from "@/lib/utils";

export function HomeHero() {
  const [active, setActive] = useState(0);
  const current = destinations[active];

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-black">
      <div className="absolute inset-0">
        {destinations.map((d, i) => (
          <Image
            key={d.slug}
            src={d.image}
            alt=""
            fill
            priority={i === 0}
            sizes="100vw"
            className={cn(
              "object-cover transition-opacity duration-700 ken-burns",
              i === active ? "opacity-100" : "opacity-0",
            )}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-black/20 to-black/25" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 flex min-h-[100svh] flex-col justify-end px-4 pb-10 pt-32 sm:px-6 sm:pb-14 lg:px-8">
        <div className="mx-auto w-full max-w-7xl">
          <p className="fade-up type-eyebrow text-white/70">
            Hosted Kenya · {current.region}
          </p>

          <h1 className="fade-up-delay type-hero mt-3 text-white">
            Lisa Safaris
          </h1>

          <p className="fade-up-delay type-card mt-3 text-white/90">
            {current.name}
          </p>

          <p className="fade-up-delay-2 type-lead mt-4 max-w-md text-white/80">
            {current.tagline}. Camps, guides, and a host who stays with your
            journey.
          </p>

          <div className="fade-up-delay-2 mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link
              href="/enquire"
              className="type-nav group inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 py-2 text-white backdrop-blur-md transition hover:border-white/40 hover:bg-white/15"
            >
              <span className="size-1.5 rounded-full bg-primary shadow-[0_0_10px_rgb(196_120_58/0.8)]" />
              Plan your safari
              <ArrowUpRight className="size-3.5 opacity-70 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
            </Link>
            <Link
              href={`/destinations/${current.slug}`}
              className="type-nav inline-flex items-center gap-1.5 text-white/75 transition hover:text-white"
            >
              Explore {current.name}
              <span aria-hidden>→</span>
            </Link>
          </div>

          <div className="mt-12 border-t border-white/15 pt-5">
            <p className="type-eyebrow text-white/45">Destinations</p>
            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
              {destinations.map((d, i) => (
                <button
                  key={d.slug}
                  type="button"
                  onClick={() => setActive(i)}
                  className={cn(
                    "border px-3 py-3 text-left transition",
                    i === active
                      ? "border-primary/50 bg-primary/15"
                      : "border-white/12 bg-black/25 hover:border-white/25 hover:bg-black/40",
                  )}
                >
                  <p
                    className={cn(
                      "type-eyebrow",
                      i === active ? "text-primary" : "text-sand",
                    )}
                  >
                    {d.region.split("·")[0]?.trim()}
                  </p>
                  <p className="type-card mt-1 text-base text-white sm:text-lg">
                    {d.name}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
