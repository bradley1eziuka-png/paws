import type { ReactNode } from "react";

// Centered photo hero shared by the service pages, spring cleanup page and
// city pages. The single H1 of the page lives here.
export function PageHero({
  eyebrow,
  title,
  description,
  image,
  alt,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  children?: ReactNode;
}) {
  return (
    <section id="top" className="relative isolate flex min-h-[60vh] items-center overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <img
          src={image}
          alt={alt}
          className="h-full w-full object-cover"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-linear-to-b from-primary/88 via-primary/75 to-primary/65" />
        <div className="absolute inset-0 bg-linear-to-r from-primary/80 via-primary/45 to-primary/30" />
      </div>

      <div className="mx-auto w-full max-w-4xl px-6 pb-20 pt-36 text-center sm:pb-24 sm:pt-40 lg:pt-44">
        <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
          <span className="size-1.5 rounded-full bg-accent" />
          {eyebrow}
        </p>
        <h1 className="font-display text-balance text-4xl font-black leading-[1.07] tracking-tight text-white sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/85 sm:text-xl">
          {description}
        </p>
        {children}
      </div>
    </section>
  );
}
