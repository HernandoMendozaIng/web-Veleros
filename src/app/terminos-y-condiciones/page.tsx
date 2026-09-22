import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Términos y condiciones",
  description: "Términos y condiciones de reserva y uso del sitio de Hotel Los Veleros.",
  alternates: { canonical: "/terminos-y-condiciones" },
};

export default function TerminosPage() {
  return (
    <>
      <Header />
      <Breadcrumbs items={[{ label: "Términos y condiciones", href: "/terminos-y-condiciones" }]} />
      <main className="bg-sand py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h1 className="font-display text-3xl text-ink sm:text-4xl">
            Términos y condiciones
          </h1>

          <div className="mt-8 max-w-none space-y-6 text-sm leading-relaxed text-ink-soft">
            <h2 className="font-display text-lg text-ink">1. Reservas</h2>
            <p>
              Toda reserva solicitada a través de este sitio queda sujeta a
              confirmación de disponibilidad por parte de {siteConfig.legalName}.
              La reserva se considera confirmada una vez el Hotel la valida y
              se completa el pago correspondiente a través de la pasarela de
              pagos autorizada.
            </p>

            <h2 className="font-display text-lg text-ink">2. Pagos</h2>
            <p>
              Los pagos en línea se procesan a través de un proveedor externo
              de pasarela de pago. El Hotel no almacena datos de tarjetas.
              Las políticas de cancelación y reembolso se informan antes de
              confirmar el pago y varían según la tarifa seleccionada.
            </p>

            <h2 className="font-display text-lg text-ink">3. Check-in / check-out</h2>
            <p>
              El check-in inicia a las 3:00 p.m. y el check-out debe
              realizarse antes de las 12:00 m., salvo acuerdo previo con el
              Hotel sujeto a disponibilidad.
            </p>

            <h2 className="font-display text-lg text-ink">4. Uso del sitio</h2>
            <p>
              El contenido de este sitio (textos, fotografías, logotipo) es
              propiedad de {siteConfig.legalName} o se usa con autorización.
              Su reproducción sin permiso está prohibida.
            </p>

            <h2 className="font-display text-lg text-ink">5. Contacto</h2>
            <p>
              Para dudas sobre estos términos, escribe a{" "}
              <a href={`mailto:${siteConfig.contact.email}`} className="-my-2 inline-block py-2 text-teal underline">
                {siteConfig.contact.email}
              </a>
              .
            </p>

            <p className="rounded-xl bg-teal-light/60 p-4 text-xs text-ink-soft">
              Nota interna: texto base a validar con el hotel y su asesor
              legal, en particular la política de cancelación/reembolso y las
              condiciones específicas de la pasarela de pago que se conecte.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
