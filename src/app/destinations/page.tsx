import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/layout/page-hero";
import { destinations } from "@/lib/data";

export const metadata: Metadata = {
  title: "Destinations",
  description:
    "Explore Lisa Safaris destinations across Kenya, Ruma, Kisumu, Mara, Amboseli, Nakuru, and Samburu.",
};

export default function DestinationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Where we host"
        title="Destinations"
        subtitle="Across Kenya, from quiet western parks to the Mara, Amboseli, the Rift, and the north."
        image="https://images.unsplash.com/photo-1489392191049-fc10c97e64b8?auto=format&fit=crop&w=1800&q=80"
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map((d) => (
            <Link
              key={d.slug}
              href={`/destinations/${d.slug}`}
              className="group block"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={d.image}
                  alt={d.name}
                  fill
                  sizes="(max-width:768px) 100vw, 33vw"
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="type-eyebrow text-sand">
                    {d.region}
                  </p>
                  <h2 className="type-card">
                    {d.name}
                  </h2>
                </div>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">{d.tagline}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
