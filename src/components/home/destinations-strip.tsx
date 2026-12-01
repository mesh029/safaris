import Image from "next/image";
import Link from "next/link";
import { destinations } from "@/lib/data";

export function DestinationsStrip() {
  return (
    <section className="border-y border-white/10 bg-background px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="type-eyebrow text-sand">
              Destinations
            </p>
            <h2 className="mt-3 type-section">
              Where we host
            </h2>
          </div>
          <Link
            href="/destinations"
            className="type-nav text-primary hover:text-primary/80"
          >
            All destinations →
          </Link>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {destinations.map((d) => (
            <Link
              key={d.slug}
              href={`/destinations/${d.slug}`}
              className="group relative aspect-[3/4] overflow-hidden"
            >
              <Image
                src={d.image}
                alt={d.name}
                fill
                sizes="(max-width:768px) 100vw, 20vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="type-eyebrow text-sand">
                  {d.region}
                </p>
                <p className="type-card">
                  {d.name}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
