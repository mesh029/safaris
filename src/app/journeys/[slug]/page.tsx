import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EnquireForm } from "@/components/enquire/enquire-form";
import { PageHero } from "@/components/layout/page-hero";
import { getDestination, getJourney, getStay, journeys } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return journeys.map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const j = getJourney(slug);
  if (!j) return { title: "Journey" };
  return { title: j.title, description: j.summary };
}

export default async function JourneyDetailPage({ params }: Props) {
  const { slug } = await params;
  const journey = getJourney(slug);
  if (!journey) notFound();

  const dests = journey.destinationSlugs
    .map((s) => getDestination(s))
    .filter(Boolean);
  const relatedStays = journey.staySlugs.map((s) => getStay(s)).filter(Boolean);

  return (
    <>
      <PageHero
        eyebrow={`${journey.duration} · ${journey.pace}`}
        title={journey.title}
        subtitle={journey.highlight}
        image={journey.image}
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="max-w-3xl text-lg leading-relaxed">{journey.summary}</p>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <h2 className="type-card">
              Day by day
            </h2>
            <ol className="mt-6 space-y-6">
              {journey.days.map((day) => (
                <li key={day.day} className="border-t border-white/15 pt-5">
                  <p className="type-eyebrow text-sand">
                    Day {day.day}
                  </p>
                  <p className="mt-1 text-xl">{day.title}</p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {day.detail}
                  </p>
                </li>
              ))}
            </ol>
          </div>
          <div className="bg-dusk p-6 sm:p-8">
            <h2 className="type-card">
              Included
            </h2>
            <ul className="mt-6 space-y-3">
              {journey.inclusions.map((item) => (
                <li
                  key={item}
                  className="border-b border-white/10 pb-3 text-sm text-foreground/90 last:border-0"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {dests.length > 0 && (
        <section className="border-t border-white/10 px-4 py-14 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <h2 className="type-card">
              Destinations
            </h2>
            <div className="mt-6 flex flex-wrap gap-3">
              {dests.map((d) =>
                d ? (
                  <Link
                    key={d.slug}
                    href={`/destinations/${d.slug}`}
                    className="rounded-md border border-white/15 px-4 py-2 text-xs uppercase tracking-[0.16em] transition hover:border-primary hover:text-primary"
                  >
                    {d.name}
                  </Link>
                ) : null,
              )}
            </div>
          </div>
        </section>
      )}

      {relatedStays.length > 0 && (
        <section className="px-4 pb-8 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <h2 className="type-card">
              Where you stay
            </h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {relatedStays.map((stay) =>
                stay ? (
                  <Link
                    key={stay.slug}
                    href={`/stays/${stay.slug}`}
                    className="group grid gap-4 sm:grid-cols-2"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={stay.image}
                        alt={stay.name}
                        fill
                        sizes="40vw"
                        className="object-cover transition duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-col justify-center">
                      <h3 className="type-card">
                        {stay.name}
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground line-clamp-3">
                        {stay.summary}
                      </p>
                    </div>
                  </Link>
                ) : null,
              )}
            </div>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
        <h2 className="type-section">
          Enquire for this journey
        </h2>
        <EnquireForm className="mt-8" defaults={{ journey: journey.slug }} />
      </section>
    </>
  );
}
