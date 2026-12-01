import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EnquireForm } from "@/components/enquire/enquire-form";
import { PageHero } from "@/components/layout/page-hero";
import { Button } from "@/components/ui/button";
import {
  destinations,
  getDestination,
  journeysForDestination,
  staysForDestination,
} from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const d = getDestination(slug);
  if (!d) return { title: "Destination" };
  return {
    title: d.name,
    description: d.summary,
  };
}

export default async function DestinationDetailPage({ params }: Props) {
  const { slug } = await params;
  const destination = getDestination(slug);
  if (!destination) notFound();

  const relatedStays = staysForDestination(slug);
  const relatedJourneys = journeysForDestination(slug);

  return (
    <>
      <PageHero
        eyebrow={destination.region}
        title={destination.name}
        subtitle={destination.tagline}
        image={destination.image}
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="max-w-2xl text-lg leading-relaxed text-foreground/90">
              {destination.summary}
            </p>
            <div className="mt-10 grid gap-6 border-t border-white/15 pt-8 sm:grid-cols-2">
              <div>
                <p className="type-eyebrow text-muted-foreground">
                  Best season
                </p>
                <p className="mt-2 text-sm">{destination.bestSeason}</p>
              </div>
              <div>
                <p className="type-eyebrow text-muted-foreground">
                  Wildlife highlights
                </p>
                <p className="mt-2 text-sm">
                  {destination.wildlife.join(" · ")}
                </p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {destination.gallery.slice(0, 2).map((src) => (
              <div key={src} className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="25vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {relatedStays.length > 0 && (
        <section className="border-t border-white/10 px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <h2 className="type-section">
              Stays here
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedStays.map((stay) => (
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
                  <h3 className="type-card mt-3">
                    {stay.name}
                  </h3>
                  <p className="text-xs uppercase tracking-[0.16em] text-sand">
                    {stay.style}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {relatedJourneys.length > 0 && (
        <section className="bg-dusk px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <h2 className="type-section">
              Journeys that pass through
            </h2>
            <div className="mt-8 space-y-4">
              {relatedJourneys.map((journey) => (
                <Link
                  key={journey.slug}
                  href={`/journeys/${journey.slug}`}
                  className="flex flex-col justify-between gap-2 border-b border-white/15 py-5 transition hover:text-primary sm:flex-row sm:items-center"
                >
                  <span className="type-card">
                    {journey.title}
                  </span>
                  <span className="text-xs uppercase tracking-[0.16em] text-sand">
                    {journey.duration}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
        <h2 className="type-section">
          Enquire for {destination.name}
        </h2>
        <p className="mt-3 text-sm text-muted-foreground">
          Prefills this destination, adjust anything you need.
        </p>
        <EnquireForm
          className="mt-8"
          defaults={{ destination: destination.slug }}
        />
        <div className="mt-6">
          <Button
            variant="outline"
            render={<Link href="/enquire" />}
            className="h-10 text-xs uppercase tracking-[0.14em]"
          >
            Or use the full enquire page
          </Button>
        </div>
      </section>
    </>
  );
}
