import Image from "next/image";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  image: string;
}) {
  return (
    <section className="relative min-h-[52vh] overflow-hidden pt-28 sm:min-h-[56vh] sm:pt-24 lg:pt-20">
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-black/25 to-black/30" />
      <div className="relative z-10 mx-auto flex min-h-[52vh] max-w-7xl flex-col justify-end px-4 pb-12 sm:min-h-[56vh] sm:px-6 lg:px-8">
        {eyebrow ? (
          <p className="type-eyebrow text-sand">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="type-hero mt-3 text-white">{title}</h1>
        {subtitle ? (
          <p className="type-lead mt-4 max-w-2xl text-white/80">{subtitle}</p>
        ) : null}
      </div>
    </section>
  );
}
