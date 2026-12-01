import type { Metadata } from "next";
import { Suspense } from "react";
import { EnquireForm } from "@/components/enquire/enquire-form";
import { PageHero } from "@/components/layout/page-hero";
import { EnquireDefaultsFromSearch } from "@/components/enquire/enquire-defaults";

export const metadata: Metadata = {
  title: "Enquire",
  description:
    "Enquire with Lisa Safaris for a hosted multi-destination safari.",
};

export default function EnquirePage() {
  return (
    <>
      <PageHero
        eyebrow="Plan with us"
        title="Enquire"
        subtitle="Share a little about your travel, we reply within one business day with hosted itinerary ideas."
        image="https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=1800&q=80"
      />
      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <Suspense fallback={<EnquireForm />}>
          <EnquireDefaultsFromSearch />
        </Suspense>
      </section>
    </>
  );
}
