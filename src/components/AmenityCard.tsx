import Image from "next/image";
import type { Amenity } from "@/lib/amenities-data";

export function AmenityCard({ amenity }: { amenity: Amenity }) {
  return (
    <div className="overflow-hidden rounded-3xl bg-cream ring-1 ring-ink/5">
      <div className="relative aspect-[4/3]">
        <Image
          src={amenity.image}
          alt={amenity.name}
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="p-6">
        <h3 className="font-display text-lg text-ink">{amenity.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          {amenity.description}
        </p>
      </div>
    </div>
  );
}
