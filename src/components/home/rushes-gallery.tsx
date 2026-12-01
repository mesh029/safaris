"use client";

import Image from "next/image";
import Link from "next/link";
import { gallery } from "@/lib/data";

export function RushesGallery() {
  return (
    <section className="border-t border-white/10 bg-background px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="type-eyebrow text-sand">
              Wildlife & camp life
            </p>
            <h2 className="mt-3 type-section">
              From the camps
            </h2>
            <p className="type-body mt-3 max-w-md text-muted-foreground">
              Animals at the waterhole, lantern light after dinner, landscapes
              that don’t need a caption.
            </p>
          </div>
          <Link
            href="/gallery"
            className="type-nav text-primary hover:text-primary/80"
          >
            Open gallery →
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:grid-rows-2 md:gap-4">
          {gallery.slice(0, 6).map((item, i) => (
            <figure
              key={item.id}
              className={
                i === 0
                  ? "relative col-span-2 row-span-2 aspect-square overflow-hidden md:aspect-auto md:min-h-[420px]"
                  : i === 1
                    ? "relative aspect-[4/3] overflow-hidden md:col-span-2"
                    : "relative aspect-[4/3] overflow-hidden"
              }
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes={
                  i === 0
                    ? "(max-width:768px) 100vw, 50vw"
                    : "(max-width:768px) 50vw, 25vw"
                }
                className="object-cover transition duration-700 hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-3">
                <p className="type-body text-white">{item.title}</p>
                <p className="type-meta text-white/70">{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
