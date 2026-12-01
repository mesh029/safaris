import Image from "next/image";
import { stats } from "@/lib/data";

export function StatsBar() {
  const [hero, ...rest] = stats;

  return (
    <section className="border-y border-white/10 bg-background">
      <div className="mx-auto grid max-w-7xl lg:grid-cols-[1.15fr_0.85fr]">
        <div className="relative min-h-[320px] lg:min-h-[420px]">
          <Image
            src="https://images.unsplash.com/photo-1564760055775-d63b17a55c44?auto=format&fit=crop&w=1400&q=80"
            alt="Elephants at dusk"
            fill
            sizes="(max-width:1024px) 100vw, 55vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-background/90 max-lg:bg-gradient-to-t max-lg:from-background max-lg:to-transparent" />
          <div className="absolute bottom-8 left-6 right-6 lg:bottom-10 lg:left-10">
            <p className="type-hero text-white">{hero.value}</p>
            <p className="type-eyebrow mt-2 text-sand">{hero.label}</p>
          </div>
        </div>

        <div className="flex flex-col justify-center gap-0 px-6 py-10 sm:px-10">
          {rest.map((stat) => (
            <div
              key={stat.label}
              className="flex items-baseline justify-between gap-4 border-b border-white/10 py-6 last:border-b-0"
            >
              <p className="type-body text-muted-foreground">{stat.label}</p>
              <p className="type-section text-foreground">{stat.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
