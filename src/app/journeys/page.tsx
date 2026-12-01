import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/layout/page-hero";
import { journeys } from "@/lib/data";

export const metadata: Metadata = {
  title: "Journeys",
  description: "Signature hosted safari journeys by Lisa Safaris.",
};

export default function JourneysPage() {
  return (
    <>
      <PageHero
        eyebrow="Signature trips"
        title="Journeys"
        subtitle="Curated hosted itineraries across Kenya, from Ruma and Kisumu to the Mara, Amboseli, Nakuru, and Samburu."
        image="https://images.unsplash.com/photo-1534567110243-8875d64ac8ff?auto=format&fit=crop&w=1800&q=80"
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="space-y-10">
          {journeys.map((journey, index) => (
            <Link
              key={journey.slug}
              href={`/journeys/${journey.slug}`}
              className="group grid items-stretch gap-6 border-b border-white/10 pb-10 last:border-0 lg:grid-cols-2"
            >
              <div
                className={`relative aspect-[16/10] overflow-hidden ${
                  index % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <Image
                  src={journey.image}
                  alt={journey.title}
                  fill
                  sizes="(max-width:1024px) 100vw, 50vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-center">
                <p className="type-eyebrow text-sand">
                  {journey.duration} · {journey.pace}
                </p>
                <h2 className="type-section mt-2">{journey.title}</h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
                  {journey.summary}
                </p>
                <span className="mt-6 text-xs uppercase tracking-[0.18em] text-primary">
                  View journey →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
