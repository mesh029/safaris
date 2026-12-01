import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/layout/page-hero";
import { gallery } from "@/lib/data";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Wildlife, landscapes, and camp life from Lisa Safaris journeys.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="From the field"
        title="From the camps"
        subtitle="Wildlife, landscapes, and camp life from, camps, and the quiet minutes between."
        image="https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=1800&q=80"
      />
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          {gallery.map((item, i) => (
            <figure key={item.id} className="mb-4 break-inside-avoid">
              <div
                className={`relative overflow-hidden ${
                  i % 3 === 0 ? "aspect-[3/4]" : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width:768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 px-0.5">
                <p className="text-sm">{item.title}</p>
                <p className="text-xs text-muted-foreground">{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
