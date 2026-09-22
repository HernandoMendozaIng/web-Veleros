import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FaqJsonLd } from "@/components/JsonLd";
import { faqs } from "@/lib/faq-data";

export const metadata: Metadata = {
  title: "Preguntas frecuentes",
  description:
    "Resolvemos las dudas más comunes sobre check-in, ubicación, pagos y servicios de Hotel Los Veleros en Santa Marta.",
  alternates: { canonical: "/preguntas-frecuentes" },
};

export default function FaqPage() {
  return (
    <>
      <Header />
      <FaqJsonLd faqs={faqs} />
      <PageHero
        eyebrow="Ayuda"
        title="Preguntas frecuentes"
        image="/images/amenities/coworking.webp"
        imageAlt="Zona de estar de Hotel Los Veleros"
        crumbs={[{ label: "Preguntas frecuentes", href: "/preguntas-frecuentes" }]}
      />
      <main className="bg-sand py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <FaqAccordion faqs={faqs} />
        </div>
      </main>
      <Footer />
    </>
  );
}
