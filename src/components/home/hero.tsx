"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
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
        {/* Soft blend - keep the photo dominant */}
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

          <div className="fade-up-delay-2 mt-8 flex flex-wrap items-center gap-3">
            <Button render={<Link href="/enquire" />} size="lg">
              Plan your safari
            </Button>
            <Button
              variant="outline"
              size="lg"
              render={<Link href={`/destinations/${current.slug}`} />}
              className="border-white/30 bg-transparent text-white hover:bg-white/10"
            >
              Explore {current.name}
            </Button>
          </div>

          <div className="mt-12 flex flex-wrap items-end justify-between gap-4 border-t border-white/15 pt-5">
            <p className="type-meta max-w-xs text-white/55">
              Ruma, Kisumu, Mara, Amboseli, Nakuru and Samburu, hosted across
              Kenya.
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {destinations.map((d, i) => (
                <button
                  key={d.slug}
                  type="button"
                  onClick={() => setActive(i)}
                  className={cn(
                    "type-nav transition",
                    i === active
                      ? "text-primary"
                      : "text-white/50 hover:text-white",
                  )}
                >
                  {d.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
