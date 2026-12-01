import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/layout/page-hero";
import { getDestination, stays } from "@/lib/data";

export const metadata: Metadata = {
  title: "Stays",
  description: "Camps and lodges hosted with Lisa Safaris.",
};

export default function StaysPage() {
  return (
    <>
      <PageHero
        eyebrow="Tourist hosting"
        title="Stays"
        subtitle="Tented camps, lakeside lodges, and park-edge stays chosen for atmosphere, guides, and how they hold the night."
        image="https://images.unsplash.com/photo-1523805328068-ba0c4c0f0c1c?auto=format&fit=crop&w=1800&q=80"
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {stays.map((stay) => {
            const dest = getDestination(stay.destinationSlug);
            return (
              <Link
                key={stay.slug}
                href={`/stays/${stay.slug}`}
                className="group block"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={stay.image}
                    alt={stay.name}
                    fill
                    sizes="33vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="mt-4 type-eyebrow text-sand">
                  {stay.style}
                  {dest ? ` · ${dest.name}` : ""}
                </p>
                <h2 className="type-card mt-1">
                  {stay.name}
                </h2>
                <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                  {stay.summary}
                </p>
              </Link>
            );
          })}
        </div>
      </section>
    </>
  );
}
