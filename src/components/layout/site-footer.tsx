import Link from "next/link";
import { BrandMark } from "@/components/layout/brand-mark";

const columns = [
  {
    title: "Explore",
    links: [
      { href: "/destinations", label: "Destinations" },
      { href: "/journeys", label: "Journeys" },
      { href: "/stays", label: "Stays" },
      { href: "/gallery", label: "Gallery" },
    ],
  },
  {
    title: "Lisa Safaris",
    links: [
      { href: "/about", label: "About" },
      { href: "/enquire", label: "Enquire" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-dusk">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <BrandMark className="size-8 text-primary" />
            <p className="type-card">Lisa Safaris</p>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Hosted Kenya safaris, from Ruma and Kisumu to the Mara, Amboseli,
            Nakuru, and Samburu. Wild days, thoughtful camps.
          </p>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <p className="text-xs uppercase tracking-[0.2em] text-sand">
              {col.title}
            </p>
            <ul className="mt-4 space-y-2">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-foreground/85 transition hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© 2026 Lisa Safaris. Crafted for the wild curious.</p>
          <p>Enquire only, we reply within one business day.</p>
        </div>
      </div>
    </footer>
  );
}
