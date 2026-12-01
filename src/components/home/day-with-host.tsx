const moments = [
  {
    time: "05:40",
    title: "Airstrip welcome",
    detail:
      "Your host meets the charter. Bags handled. First coffee under the wing.",
  },
  {
    time: "06:30",
    title: "Into the reserve",
    detail: "Private vehicle, guide already briefed on what you hope to see.",
  },
  {
    time: "12:00",
    title: "Bush table",
    detail:
      "Shade, cold drinks, and a pause where the landscape does the talking.",
  },
  {
    time: "17:15",
    title: "Golden hour",
    detail: "Sundowners on a ridge. The day ends the way it should, slowly.",
  },
  {
    time: "20:00",
    title: "Camp night",
    detail: "Lanterns, dinner, and tomorrow’s plan sketched over dessert.",
  },
];

export function DayWithHost() {
  return (
    <section className="bg-dusk px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="type-eyebrow text-sand">
            Tourist hosting
          </p>
          <h2 className="mt-4 type-section">
            A day with your host
          </h2>
          <p className="type-body mt-4 text-muted-foreground">
            This is what Lisa Safaris feels like on the ground: not a brochure
            checklist, a rhythm.
          </p>
        </div>

        <ol className="mt-12 grid gap-0 md:grid-cols-5">
          {moments.map((m, i) => (
            <li
              key={m.time}
              className="relative border-t border-white/15 pt-6 md:border-t-0 md:border-l md:pt-0 md:pl-5 md:first:border-l-0 md:first:pl-0"
            >
              <span className="type-meta font-mono text-primary">{m.time}</span>
              <p className="type-card mt-3 text-lg">{m.title}</p>
              <p className="type-body mt-2 text-muted-foreground">{m.detail}</p>
              {i < moments.length - 1 ? (
                <span className="absolute -right-2 top-8 hidden h-px w-4 bg-white/20 md:block" />
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
