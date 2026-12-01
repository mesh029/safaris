import Image from "next/image";
import Link from "next/link";
import { stays, getDestination } from "@/lib/data";

export function StaysTeaser() {
  const featured = stays.slice(0, 3);

  return (
    <section className="bg-background px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="type-eyebrow text-sand">
              Stay with us
            </p>
            <h2 className="mt-3 type-section">
              Camps & lodges
            </h2>
          </div>
          <Link
            href="/stays"
            className="type-nav text-primary hover:text-primary/80"
          >
            Browse stays →
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {featured.map((stay) => {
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
                    sizes="(max-width:768px) 100vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="mt-4 type-eyebrow text-sand">
                  {stay.style}
                  {dest ? ` · ${dest.name}` : ""}
                </p>
                <h3 className="mt-1 type-card">
                  {stay.name}
                </h3>
                <p className="type-body mt-2 line-clamp-2 text-muted-foreground">
                  {stay.summary}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
