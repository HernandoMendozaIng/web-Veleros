import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { GalleryGrid } from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Galería de fotos",
  description:
    "Recorre en fotos las habitaciones, la piscina, el restaurante y el entorno natural de Hotel Los Veleros en Santa Marta.",
  alternates: { canonical: "/galeria" },
};

export default function GaleriaPage() {
  return (
    <>
      <Header />
      <PageHero
        eyebrow="Galería"
        title="Veleros, en imágenes"
        description="Fotografías tomadas en el hotel. Estamos renovando el set completo con fotografía profesional próximamente."
        image="/images/gallery/comida-3.webp"
        imageAlt="Ceviche servido junto al manglar de Hotel Los Veleros"
        crumbs={[{ label: "Galería", href: "/galeria" }]}
      />
      <main className="bg-sand py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <GalleryGrid />
        </div>
      </main>
      <Footer />
    </>
  );
}
