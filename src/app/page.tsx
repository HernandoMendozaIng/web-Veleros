import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/Button";
import { HomeHero } from "@/components/HomeHero";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { RoomCard } from "@/components/RoomCard";
import { AmenityCard } from "@/components/AmenityCard";
import { ReviewsSection } from "@/components/ReviewsSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import { rooms } from "@/lib/rooms-data";
import { amenities } from "@/lib/amenities-data";
import { faqs } from "@/lib/faq-data";
import { siteConfig } from "@/lib/site-config";

export default function HomePage() {
  return (
    <>
      <Header transparent />

      {/* Hero: CTA visible sin hacer scroll */}
      <section className="relative flex min-h-[92dvh] items-center overflow-hidden bg-ink">
        <Image
          src="/images/gallery/playa.webp"
          alt="Atardecer en la playa frente a Hotel Los Veleros, Santa Marta"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ink/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/55 to-ink/35" />

        <HomeHero />
      </section>

      <main>
        {/* Bienvenida */}
        <section className="bg-sand py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-16">
              <Reveal>
                <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
                  <Image
                    src="/images/hotel-actual/zonaestar-coworking.webp"
                    alt="Zona de estar con murales tropicales en Hotel Los Veleros"
                    fill
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <SectionHeading
                  eyebrow="Bienvenido a Veleros"
                  title="Un hotel con alma caribeña, pensado para familias y grupos"
                  description={siteConfig.description}
                />
                <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 text-sm text-ink-soft">
                  <li className="flex items-center gap-2">
                    <Dot /> 30 m del mar
                  </li>
                  <li className="flex items-center gap-2">
                    <Dot /> 8 min a El Rodadero
                  </li>
                  <li className="flex items-center gap-2">
                    <Dot /> Piscina y restaurante
                  </li>
                  <li className="flex items-center gap-2">
                    <Dot /> WiFi y zona coworking
                  </li>
                </ul>
                <div className="mt-8">
                  <Button href="/nosotros" variant="secondary">
                    Conoce nuestra historia
                  </Button>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Habitaciones */}
        <section className="bg-teal-light/40 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-6">
                <SectionHeading
                  eyebrow="Habitaciones"
                  title="Espacios cómodos para cada tipo de viaje"
                />
                <Link
                  href="/habitaciones"
                  className="text-sm font-medium text-teal hover:underline"
                >
                  Ver todas las habitaciones →
                </Link>
              </div>
            </Reveal>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {rooms.map((room, i) => (
                <Reveal key={room.slug} delay={i * 0.08}>
                  <RoomCard room={room} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* El hotel / amenidades */}
        <section className="bg-sand py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal>
              <SectionHeading
                eyebrow="El hotel"
                title="Todo lo que necesitas, sin salir de Veleros"
                align="center"
              />
            </Reveal>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {amenities.slice(0, 3).map((amenity, i) => (
                <Reveal key={amenity.slug} delay={i * 0.08}>
                  <AmenityCard amenity={amenity} />
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.2}>
              <div className="mt-10 text-center">
                <Button href="/el-hotel" variant="secondary">
                  Ver todas las instalaciones
                </Button>
              </div>
            </Reveal>
          </div>
        </section>

        <ReviewsSection />

        {/* FAQ */}
        <section className="bg-sand py-20 sm:py-28">
          <div className="mx-auto max-w-4xl px-5 sm:px-8">
            <Reveal>
              <SectionHeading
                eyebrow="Preguntas frecuentes"
                title="Antes de reservar"
                align="center"
              />
            </Reveal>
            <Reveal delay={0.1} className="mt-10">
              <FaqAccordion faqs={faqs.slice(0, 5)} />
            </Reveal>
          </div>
        </section>

        {/* CTA final */}
        <section className="relative overflow-hidden bg-ink py-24 text-center sm:py-28">
          <Image
            src="/images/hotel-actual/piscina.webp"
            alt="Piscina de Hotel Los Veleros al anochecer"
            fill
            sizes="100vw"
            className="object-cover opacity-40"
          />
          <div className="relative z-10 mx-auto max-w-2xl px-5 sm:px-8">
            <h2 className="font-display text-3xl text-cream sm:text-4xl">
              Tu próximo atardecer en el Caribe te espera
            </h2>
            <p className="mt-4 text-cream/80">
              Reserva directo con nosotros y asegura el mejor precio disponible.
            </p>
            <div className="mt-8 flex justify-center gap-3">
              <Button href="/reservar">Reservar ahora</Button>
              <Button href="/ubicacion" variant="ghost">
                Cómo llegar
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

function Dot() {
  return <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-teal" aria-hidden />;
}
