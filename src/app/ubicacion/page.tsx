import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Ubicación y contacto",
  description:
    "Hotel Los Veleros está en Pozos Colorados, Santa Marta, a 30 metros del mar y 8 minutos de El Rodadero. Mapa, teléfonos y formulario de contacto.",
  alternates: { canonical: "/ubicacion" },
};

export default function UbicacionPage() {
  const mapQuery = encodeURIComponent(siteConfig.address.full);

  return (
    <>
      <Header />
      <PageHero
        eyebrow="Ubicación"
        title="Cómo llegar a Veleros"
        description={`${siteConfig.address.full}. ${siteConfig.address.note}.`}
        image="/images/hotel-actual/puente-en-mangrar.webp"
        imageAlt="Sendero de manglar cerca de Hotel Los Veleros"
        crumbs={[{ label: "Ubicación", href: "/ubicacion" }]}
      />
      <main className="bg-sand py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-2">
          <div>
            <div className="overflow-hidden rounded-3xl ring-1 ring-ink/5">
              <iframe
                title="Mapa de ubicación de Hotel Los Veleros"
                src={`https://maps.google.com/maps?q=${mapQuery}&z=15&output=embed`}
                className="h-[360px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <dl className="mt-8 space-y-5 text-sm">
              <div>
                <dt className="font-semibold text-ink">Dirección</dt>
                <dd className="text-ink-soft">{siteConfig.address.full}</dd>
              </div>
              <div>
                <dt className="font-semibold text-ink">Teléfonos</dt>
                <dd className="text-ink-soft">
                  {siteConfig.contact.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s/g, "")}`}
                      className="-my-2 block py-2 hover:text-teal"
                    >
                      {phone}
                    </a>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-ink">Correo</dt>
                <dd className="text-ink-soft">
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="-my-2 inline-block py-2 hover:text-teal"
                  >
                    {siteConfig.contact.email}
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div className="rounded-3xl bg-cream p-6 ring-1 ring-ink/5 sm:p-8">
            <h2 className="font-display text-xl text-ink">Escríbenos</h2>
            <p className="mt-2 text-sm text-ink-soft">
              ¿Tienes dudas antes de reservar? Cuéntanos y te respondemos lo
              antes posible.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
