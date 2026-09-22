import Image from "next/image";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  crumbs,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  image: string;
  imageAlt: string;
  crumbs: Crumb[];
}) {
  return (
    <section className="relative overflow-hidden bg-ink">
      <div className="relative h-[46vh] min-h-[320px]">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/10" />
      </div>
      <div className="absolute inset-x-0 bottom-0">
        <Breadcrumbs items={crumbs} light />
        <div className="mx-auto max-w-7xl px-5 pb-10 pt-4 sm:px-8">
          {eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cream/70">
              {eyebrow}
            </p>
          )}
          <h1 className="mt-3 max-w-2xl font-display text-3xl text-cream sm:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="mt-4 max-w-xl text-sm text-cream/80 sm:text-base">
              {description}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
