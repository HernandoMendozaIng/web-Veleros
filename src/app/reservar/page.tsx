import type { Metadata } from "next";
import { Suspense } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { BookingForm } from "@/components/BookingForm";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Reservar",
  description:
    "Reserva tu habitación en Hotel Los Veleros, Santa Marta. Confirmación directa y pago seguro en línea.",
  alternates: { canonical: "/reservar" },
};

export default function ReservarPage() {
  return (
    <>
      <Header />
      <PageHero
        eyebrow="Reservar"
        title="Reserva tu estadía"
        description="Elige tus fechas y te llevamos directo a nuestro sistema oficial de reservas, con disponibilidad y precios reales."
        image="/images/gallery/piscina-3.webp"
        imageAlt="Zona de piscina de Hotel Los Veleros al atardecer"
        crumbs={[{ label: "Reservar", href: "/reservar" }]}
      />
      <main className="bg-sand py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <p className="text-sm text-ink-soft">
            También puedes reservar por WhatsApp al{" "}
            <a
              href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/[^0-9]/g, "")}`}
              className="font-medium text-teal underline"
            >
              {siteConfig.contact.phones[0]}
            </a>
            .
          </p>

          <div className="mt-8 rounded-3xl bg-cream p-6 ring-1 ring-ink/5 sm:p-10">
            <Suspense fallback={null}>
              <BookingForm />
            </Suspense>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
