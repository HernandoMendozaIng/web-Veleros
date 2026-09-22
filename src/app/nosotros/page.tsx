import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/Button";
import { MuralMotif } from "@/components/MuralMotif";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Conoce la historia de Hotel Los Veleros, un hotel familiar frente al mar en Pozos Colorados, Santa Marta.",
  alternates: { canonical: "/nosotros" },
};

export default function NosotrosPage() {
  return (
    <>
      <Header />
      <PageHero
        eyebrow="Nosotros"
        title="Un pedacito del Caribe que sentimos como propio"
        image="/images/gallery/fachada.jpg"
        imageAlt="Fachada de entrada de Hotel Los Veleros"
        crumbs={[{ label: "Nosotros", href: "/nosotros" }]}
      />
      <main className="bg-sand py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
              <Image
                src="/images/hotel-actual/pasillos-terraza.webp"
                alt="Pasillos y terrazas de Hotel Los Veleros"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-teal">
              Nuestra historia
            </p>
            <h2 className="mt-3 font-display text-3xl text-ink sm:text-4xl">
              Cerca del mar, cerca de las personas
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink-soft">
              Hotel Los Veleros nació en Pozos Colorados, un rincón tranquilo
              de Santa Marta, con la idea de ofrecer a familias y grupos un
              lugar cómodo, colorido y a pasos del mar, sin la formalidad de
              un hotel de cadena.
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              Hoy seguimos siendo un hotel de gestión cercana: piscina entre
              jardines tropicales, murales hechos por artistas locales y un
              equipo que conoce a sus huéspedes por su nombre.
            </p>
            <div className="mt-8">
              <Button href="/reservar">Reservar ahora</Button>
            </div>
          </Reveal>
        </div>

        {/* Detalle auténtico: los murales, lo más distintivo de Veleros */}
        <div className="mx-auto mt-20 max-w-7xl px-5 sm:px-8 lg:mt-28">
          <Reveal>
            <div className="grid gap-10 overflow-hidden rounded-3xl bg-teal-light/40 p-8 sm:p-12 lg:grid-cols-2 lg:items-center lg:gap-16">
              <div className="relative order-2 aspect-[4/3] overflow-hidden rounded-2xl lg:order-1">
                <Image
                  src="/images/hotel-actual/zonaestar-coworking.webp"
                  alt="Mural tropical pintado a mano en la zona social de Hotel Los Veleros"
                  fill
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="order-1 lg:order-2">
                <MuralMotif className="h-9 w-9 text-flora" />
                <h2 className="mt-4 font-display text-2xl text-ink sm:text-3xl">
                  Pintado a mano, no impreso
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink-soft">
                  Cada mural de Veleros —flores de hibisco, hojas de plátano,
                  flamencos— lo pintó un artista local directamente sobre la
                  pared. Es la seña de identidad del hotel: colorida,
                  artesanal y con más carácter que cualquier resort en serie.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </main>
      <Footer />
    </>
  );
}
