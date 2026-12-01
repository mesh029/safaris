import Image from "next/image";
import Link from "next/link";

export function QuoteBanner() {
  return (
    <section className="bg-background px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl overflow-hidden border border-white/10 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="flex flex-col justify-center bg-dusk px-8 py-14 sm:px-10">
          <p className="type-eyebrow text-sand">
            From a recent guest
          </p>
          <blockquote className="type-section mt-6 leading-snug">
            “We never once wondered what came next. Lisa’s team already had the
            next ridge in mind.”
          </blockquote>
          <p className="type-body mt-6 text-muted-foreground">
            Mara · family journey
          </p>
          <Link
            href="/journeys"
            className="mt-8 type-nav text-primary hover:text-primary/80"
          >
            See hosted journeys →
          </Link>
        </div>
        <div className="relative min-h-[280px] lg:min-h-full">
          <Image
            src="https://images.unsplash.com/photo-1489392191049-fc10c97e64b8?auto=format&fit=crop&w=1600&q=80"
            alt="Open savanna at dusk"
            fill
            sizes="(max-width:1024px) 100vw, 55vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
