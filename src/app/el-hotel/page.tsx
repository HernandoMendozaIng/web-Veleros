import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { AmenityCard } from "@/components/AmenityCard";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { amenities } from "@/lib/amenities-data";

export const metadata: Metadata = {
  title: "El hotel",
  description:
    "Piscina entre jardines tropicales, restaurante con cocina local e internacional, sendero de manglar y zona de coworking en Hotel Los Veleros, Santa Marta.",
  alternates: { canonical: "/el-hotel" },
};

export default function ElHotelPage() {
  return (
    <>
      <Header />
      <PageHero
        eyebrow="El hotel"
        title="Instalaciones para disfrutar cada momento del día"
        description="Del amanecer junto a la piscina al atardecer en el restaurante, Veleros está diseñado para que no tengas que salir a buscar más."
        image="/images/amenities/piscina.webp"
        imageAlt="Piscina de Hotel Los Veleros al atardecer"
        crumbs={[{ label: "El hotel", href: "/el-hotel" }]}
      />
      <main className="bg-sand py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-8 sm:grid-cols-2 lg:grid-cols-3">
          {amenities.map((amenity, i) => (
            <Reveal key={amenity.slug} delay={i * 0.06}>
              <AmenityCard amenity={amenity} />
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2}>
          <div className="mx-auto mt-14 max-w-2xl px-5 text-center sm:px-8">
            <h2 className="font-display text-2xl text-ink">
              ¿Listo para vivir Veleros?
            </h2>
            <div className="mt-6">
              <Button href="/reservar">Reservar ahora</Button>
            </div>
          </div>
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
