import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { journeys } from "@/lib/data";

export function FeaturedJourney() {
  const journey = journeys[0];

  return (
    <section className="bg-background px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden border border-white/10 lg:grid lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative min-h-[380px] lg:min-h-[560px]">
          <Image
            src={journey.image}
            alt={journey.title}
            fill
            sizes="(max-width:1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-center bg-dusk px-6 py-14 sm:px-10 lg:px-12">
          <p className="type-eyebrow text-sand">
            Signature journey
          </p>
          <h2 className="mt-4 type-section">
            {journey.title}
          </h2>
          <p className="type-body mt-2 text-muted-foreground">
            {journey.duration} · {journey.pace}
          </p>
          <p className="type-lead mt-6 max-w-md text-foreground/85">
            {journey.summary}
          </p>
          <p className="type-body mt-4 text-sand">{journey.highlight}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              render={<Link href={`/journeys/${journey.slug}`} />}
              size="lg"
            >
              Journey details
            </Button>
            <Button
              variant="outline"
              render={<Link href="/journeys" />}
              size="lg"
            >
              All journeys
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
