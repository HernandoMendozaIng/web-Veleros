import Image from "next/image";
import Link from "next/link";
import type { Room } from "@/lib/rooms-data";

export function RoomCard({ room }: { room: Room }) {
  return (
    <Link
      href={`/habitaciones/${room.slug}`}
      className="group block [transform:translateZ(0)] isolate overflow-hidden rounded-3xl bg-cream shadow-sm shadow-ink/5 ring-1 ring-ink/5 transition-shadow hover:shadow-lg hover:shadow-ink/10"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={room.images[0]}
          alt={`Habitación ${room.name} en Hotel Los Veleros, Santa Marta`}
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <span className="glass-light absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-medium text-ink">
          Hasta {room.capacity} huéspedes
        </span>
      </div>
      <div className="p-6">
        <h3 className="font-display text-xl text-ink">{room.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          {room.shortDescription}
        </p>
        <div className="mt-4 flex items-center justify-between gap-3 border-t border-ink/10 pt-4 text-sm">
          <span className="text-ink-soft">
            {room.beds}
            {room.sizeM2 ? ` · ${room.sizeM2} m²` : ""}
          </span>
          <span className="shrink-0 font-medium text-teal group-hover:underline">
            Ver habitación →
          </span>
        </div>
      </div>
    </Link>
  );
}
