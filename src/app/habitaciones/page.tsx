import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { RoomCard } from "@/components/RoomCard";
import { Reveal } from "@/components/Reveal";
import { rooms } from "@/lib/rooms-data";

export const metadata: Metadata = {
  title: "Habitaciones",
  description:
    "Conoce las habitaciones de Hotel Los Veleros en Santa Marta: Standard Doble, Triple, Cuádruple y Quíntuple, todas con aire acondicionado y baño privado, a 30 metros del mar.",
  alternates: { canonical: "/habitaciones" },
};

export default function RoomsPage() {
  return (
    <>
      <Header />
      <PageHero
        eyebrow="Habitaciones"
        title="Elige el espacio ideal para tu viaje"
        description="Cuatro tipos de habitación pensados para parejas, familias y grupos, todas a pasos de la piscina y el mar."
        image="/images/rooms/standard-cuadruple-1.webp"
        imageAlt="Habitación familiar de Hotel Los Veleros"
        crumbs={[{ label: "Habitaciones", href: "/habitaciones" }]}
      />
      <main className="bg-sand py-16 sm:py-24">
        <div className="mx-auto grid max-w-5xl gap-6 px-5 sm:px-8 sm:grid-cols-2">
          {rooms.map((room, i) => (
            <Reveal key={room.slug} delay={i * 0.08}>
              <RoomCard room={room} />
            </Reveal>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
