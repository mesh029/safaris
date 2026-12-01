import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/layout/page-hero";
import { Button } from "@/components/ui/button";
import { aboutFacts, stats } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Lisa Safaris hosts travellers across Kenya, Ruma, Kisumu, Maasai Mara, Amboseli, Nakuru, and Samburu.",
};

const guides = [
  {
    name: "Amina Otieno",
    role: "Lead host · Mara & Rift",
    bio: "Reads the Mara like a diary. Guests leave knowing the names of the lions.",
  },
  {
    name: "Brian Ochieng",
    role: "Western Kenya · Ruma & Kisumu",
    bio: "Knows every quiet track in Ruma and the best lake hour in Kisumu.",
  },
  {
    name: "Grace Lekishon",
    role: "North & Amboseli",
    bio: "Northern specials by day, elephant stories by evening fire.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title="Hosting Kenya"
        subtitle="Lisa Safaris plans and hosts journeys across Kenya, camps, guides, logistics, and the human thread that ties west, south, rift, and north together."
        image="https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1800&q=80"
      />

      <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
        <p className="type-section text-balance leading-snug">
          We are not a booking engine.{" "}
          <span className="text-sand">
            We meet you in Kisumu or Nairobi, know which tent faces the
            waterhole, and stay with your journey until the last transfer.
          </span>
        </p>
        <div className="mt-14 grid gap-6 border-t border-white/15 pt-8 sm:grid-cols-2">
          {aboutFacts.map((fact) => (
            <div key={fact.label} className="border-b border-white/10 pb-5">
              <p className="type-eyebrow text-muted-foreground">
                {fact.label}
              </p>
              <p className="mt-2 text-lg">{fact.value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-dusk px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="type-section">{stat.value}</p>
              <p className="type-eyebrow mt-2 text-sand">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">
        <div className="relative aspect-[4/5] overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1564760055775-d63b17a55c44?auto=format&fit=crop&w=1200&q=80"
            alt="Elephants at dusk"
            fill
            sizes="(max-width:1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div>
          <p className="type-eyebrow text-sand">
            How hosting works
          </p>
          <h2 className="mt-3 type-section">
            Meet · Lodge · Guide · Depart
          </h2>
          <ol className="mt-8 space-y-5 text-sm leading-relaxed text-foreground/85">
            <li>
              <span className="text-primary">01. </span> You enquire. We shape
              dates, destinations, and pace around who you are.
            </li>
            <li>
              <span className="text-primary">02. </span> We lock camps and
              transfers. Lisa Safaris stays your single point of contact.
            </li>
            <li>
              <span className="text-primary">03. </span> On the ground, your
              host and guide carry the day: drives, walks, dinners, surprises.
            </li>
            <li>
              <span className="text-primary">04. </span> You leave with stories.
              We leave the parks as we found them.
            </li>
          </ol>
          <Button render={<Link href="/enquire" />} size="lg" className="mt-10">
            Start an enquiry
          </Button>
        </div>
      </section>

      <section className="border-t border-white/10 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="type-eyebrow text-sand">
            Guides & ethics
          </p>
          <h2 className="mt-3 type-section">
            Faces of the field
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {guides.map((g) => (
              <article key={g.name} className="border-t border-white/15 pt-5">
                <h3 className="text-xl">{g.name}</h3>
                <p className="mt-1 type-eyebrow text-sand">
                  {g.role}
                </p>
                <p className="mt-4 text-sm text-muted-foreground">{g.bio}</p>
              </article>
            ))}
          </div>
          <p className="mt-12 max-w-2xl text-sm text-muted-foreground">
            We partner with community-linked camps, pay park fees that fund
            conservation, and keep group sizes small so Kenya’s wildlife stays
            the main event.
          </p>
        </div>
      </section>
    </>
  );
}
