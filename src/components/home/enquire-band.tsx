import Link from "next/link";
import { EnquireForm } from "@/components/enquire/enquire-form";
import { Button } from "@/components/ui/button";

export function EnquireBand() {
  return (
    <section className="bg-dusk px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <p className="type-eyebrow text-sand">
            Enquire
          </p>
          <h2 className="mt-3 type-section">
            Tell us when you want to go
          </h2>
          <p className="type-body mt-5 max-w-md text-muted-foreground">
            Share dates, who you&apos;re travelling with, and what you hope to
            see. We reply with a hosted itinerary, camps, flights, and guides
            included.
          </p>
          <Button
            variant="outline"
            render={<Link href="/enquire" />}
            size="lg"
            className="mt-8"
          >
            Open full enquire page
          </Button>
        </div>
        <EnquireForm />
      </div>
    </section>
  );
}
