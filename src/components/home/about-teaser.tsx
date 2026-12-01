import Link from "next/link";

const regions = [
  { name: "Ruma", note: "Roan & open park" },
  { name: "Kisumu", note: "Lake Victoria hub" },
  { name: "Maasai Mara", note: "Big cats & migration" },
  { name: "Amboseli", note: "Elephants & Kilimanjaro" },
  { name: "Nakuru", note: "Rhino & rift shores" },
  { name: "Samburu", note: "Northern specials" },
];

export function AboutTeaser() {
  return (
    <section className="bg-background px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div>
          <p className="type-eyebrow text-sand">
            Who we are
          </p>
          <h2 className="mt-4 type-section">
            Kenya hosting,
            <span className="text-sand"> west to north.</span>
          </h2>
          <p className="type-lead mt-6 max-w-xl text-muted-foreground">
            Lisa Safaris designs journeys across Kenya and stays with you on the
            ground: Ruma and Kisumu for quieter western days, Mara and Amboseli
            for the icons, Nakuru and Samburu when you want the Rift and the
            north.
          </p>
          <Link
            href="/about"
            className="mt-8 inline-flex type-nav text-primary transition hover:text-primary/80"
          >
            How hosting works →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {regions.map((r) => (
            <div
              key={r.name}
              className="border border-white/10 bg-dusk/80 px-4 py-5 transition hover:border-primary/40"
            >
              <p className="type-card">
                {r.name}
              </p>
              <p className="mt-2 type-eyebrow text-sand">
                {r.note}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
