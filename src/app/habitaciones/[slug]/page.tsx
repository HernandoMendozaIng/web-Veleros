import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { Button } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { getRoomBySlug, rooms } from "@/lib/rooms-data";
import { siteConfig } from "@/lib/site-config";

export function generateStaticParams() {
  return rooms.map((room) => ({ slug: room.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const room = getRoomBySlug(slug);
  if (!room) return {};

  return {
    title: room.name,
    description: `${room.description} Capacidad para ${room.capacity} huéspedes, ${room.beds}.`,
    alternates: { canonical: `/habitaciones/${room.slug}` },
    openGraph: { images: [{ url: room.images[0] }] },
  };
}

export default async function RoomDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const room = getRoomBySlug(slug);
  if (!room) notFound();

  return (
    <>
      <Header />
      <PageHero
        eyebrow="Habitación"
        title={room.name}
        image={room.images[0]}
        imageAlt={`Habitación ${room.name} en Hotel Los Veleros`}
        crumbs={[
          { label: "Habitaciones", href: "/habitaciones" },
          { label: room.name, href: `/habitaciones/${room.slug}` },
        ]}
      />
      <main className="bg-sand py-16 sm:py-24">
        <div className="mx-auto grid max-w-5xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
              <Image
                src={room.images[0]}
                alt={`Interior de la habitación ${room.name}`}
                fill
                sizes="(min-width: 1024px) 60vw, 100vw"
                className="object-cover"
              />
            </div>
            <p className="mt-8 text-base leading-relaxed text-ink-soft">
              {room.description}
            </p>

            <h2 className="mt-10 font-display text-xl text-ink">
              Comodidades incluidas
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-3 text-sm text-ink-soft">
              {room.amenities.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-3xl bg-cream p-6 ring-1 ring-ink/5">
              <dl className="space-y-4 text-sm">
                <div className="flex justify-between border-b border-ink/10 pb-4">
                  <dt className="text-ink-soft">Capacidad</dt>
                  <dd className="font-medium text-ink">
                    {room.capacity} huéspedes
                  </dd>
                </div>
                <div className="flex justify-between border-b border-ink/10 pb-4">
                  <dt className="text-ink-soft">Camas</dt>
                  <dd className="font-medium text-ink">{room.beds}</dd>
                </div>
                {room.sizeM2 && (
                  <div className="flex justify-between border-b border-ink/10 pb-4">
                    <dt className="text-ink-soft">Tamaño aprox.</dt>
                    <dd className="font-medium text-ink">{room.sizeM2} m²</dd>
                  </div>
                )}
                <div className="flex justify-between border-b border-ink/10 pb-4">
                  <dt className="text-ink-soft">Baños</dt>
                  <dd className="font-medium text-ink">{room.bathrooms}</dd>
                </div>
                <div className="flex justify-between border-b border-ink/10 pb-4">
                  <dt className="text-ink-soft">Vista</dt>
                  <dd className="font-medium text-ink">{room.view}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-ink-soft">Fumadores</dt>
                  <dd className="font-medium text-ink">{room.smoking}</dd>
                </div>
              </dl>
              <Button href={`/reservar?habitacion=${room.slug}`} className="mt-6 w-full">
                Reservar esta habitación
              </Button>
              <p className="mt-3 text-center text-xs text-ink-soft">
                Reserva ahora, paga después · Confirmación inmediata
              </p>

              <div className="mt-6 rounded-2xl bg-sand p-4 text-xs leading-relaxed text-ink-soft">
                <p className="font-semibold text-ink">Política de cancelación</p>
                <p className="mt-1.5">{siteConfig.policies.cancellation}</p>
                <a
                  href="/preguntas-frecuentes"
                  className="mt-2 inline-block font-medium text-teal underline underline-offset-2"
                >
                  Ver todas las preguntas frecuentes →
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </main>
      <Footer />
    </>
  );
}
