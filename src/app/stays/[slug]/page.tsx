import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EnquireForm } from "@/components/enquire/enquire-form";
import { PageHero } from "@/components/layout/page-hero";
import { getDestination, getStay, journeys, stays } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return stays.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = getStay(slug);
  if (!s) return { title: "Stay" };
  return { title: s.name, description: s.summary };
}

export default async function StayDetailPage({ params }: Props) {
  const { slug } = await params;
  const stay = getStay(slug);
  if (!stay) notFound();

  const destination = getDestination(stay.destinationSlug);
  const relatedJourneys = journeys.filter((j) => j.staySlugs.includes(slug));

  return (
    <>
      <PageHero
        eyebrow={stay.style}
        title={stay.name}
        subtitle={
          destination
            ? `${destination.name}, ${destination.region} · ${stay.rooms}`
            : stay.rooms
        }
        image={stay.image}
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="max-w-2xl text-lg leading-relaxed">{stay.summary}</p>
            <h2 className="type-section mt-12">
              Amenities
            </h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {stay.amenities.map((a) => (
                <li
                  key={a}
                  className="border border-white/10 px-4 py-3 text-sm text-foreground/90"
                >
                  {a}
                </li>
              ))}
            </ul>
            {destination ? (
              <p className="mt-8 text-sm text-muted-foreground">
                In{" "}
                <Link
                  href={`/destinations/${destination.slug}`}
                  className="text-primary hover:underline"
                >
                  {destination.name}
                </Link>
                . Best season: {destination.bestSeason}.
              </p>
            ) : null}
          </div>
          <div className="grid gap-3">
            {stay.gallery.map((src) => (
              <div
                key={src}
                className="relative aspect-[16/10] overflow-hidden"
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="40vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {relatedJourneys.length > 0 && (
        <section className="bg-dusk px-4 py-14 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <h2 className="type-card">
              Featured on
            </h2>
            <div className="mt-6 space-y-3">
              {relatedJourneys.map((j) => (
                <Link
                  key={j.slug}
                  href={`/journeys/${j.slug}`}
                  className="type-card block border-b border-white/15 py-4 transition hover:text-primary"
                >
                  {j.title}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
        <h2 className="type-section">
          Enquire for this stay
        </h2>
        <EnquireForm
          className="mt-8"
          defaults={{
            stay: stay.slug,
            destination: stay.destinationSlug,
          }}
        />
      </section>
    </>
  );
}
