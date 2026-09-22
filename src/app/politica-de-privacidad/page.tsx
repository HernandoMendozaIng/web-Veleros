import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description:
    "Cómo Hotel Los Veleros recolecta, usa y protege los datos personales de sus huéspedes, conforme a la Ley 1581 de 2012 de Colombia.",
  alternates: { canonical: "/politica-de-privacidad" },
};

export default function PoliticaPrivacidadPage() {
  return (
    <>
      <Header />
      <Breadcrumbs items={[{ label: "Política de privacidad", href: "/politica-de-privacidad" }]} />
      <main className="bg-sand py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h1 className="font-display text-3xl text-ink sm:text-4xl">
            Política de privacidad
          </h1>
          <p className="mt-2 text-sm text-ink-soft">
            Última actualización: {new Date().toLocaleDateString("es-CO", { year: "numeric", month: "long", day: "numeric" })}
          </p>

          <div className="mt-8 max-w-none space-y-6 text-sm leading-relaxed text-ink-soft">
            <p>
              {siteConfig.legalName} ({"el Hotel"}) respeta la privacidad de
              quienes visitan este sitio y de sus huéspedes. Esta política
              explica qué datos personales recolectamos, para qué los usamos y
              cuáles son tus derechos, de acuerdo con la Ley 1581 de 2012 y el
              Decreto 1377 de 2013 de Colombia sobre protección de datos
              personales.
            </p>

            <h2 className="font-display text-lg text-ink">1. Datos que recolectamos</h2>
            <p>
              Recolectamos los datos que nos proporcionas directamente al usar
              el formulario de reservas o de contacto: nombre, correo
              electrónico, teléfono, fechas de estadía y, si completas tu
              reserva, los datos de pago necesarios para procesarla (estos
              últimos son gestionados directamente por nuestra pasarela de
              pagos, que cumple con el estándar PCI-DSS; el Hotel no almacena
              números de tarjeta).
            </p>
            <p>
              También recolectamos información técnica de navegación (páginas
              visitadas, tipo de dispositivo) a través de Google Analytics,
              con fines estadísticos y de mejora del sitio.
            </p>

            <h2 className="font-display text-lg text-ink">2. Finalidad del tratamiento</h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>Gestionar solicitudes de reserva y confirmar disponibilidad.</li>
              <li>Procesar pagos a través de la pasarela autorizada.</li>
              <li>Responder consultas enviadas por el formulario de contacto.</li>
              <li>Enviar comunicaciones relacionadas con tu reserva.</li>
              <li>Analizar el uso del sitio para mejorar la experiencia (Google Analytics).</li>
            </ul>

            <h2 className="font-display text-lg text-ink">3. Con quién compartimos tus datos</h2>
            <p>
              Compartimos datos únicamente con proveedores necesarios para
              operar el sitio y las reservas: la pasarela de pagos, servicios
              de correo/WhatsApp para confirmaciones, y Google Analytics para
              estadísticas de uso (de forma anonimizada). No vendemos datos
              personales a terceros.
            </p>

            <h2 className="font-display text-lg text-ink">4. Tus derechos</h2>
            <p>
              Como titular de tus datos puedes conocer, actualizar, rectificar
              y solicitar la supresión de tu información, así como revocar la
              autorización otorgada, escribiendo a{" "}
              <a href={`mailto:${siteConfig.contact.email}`} className="-my-2 inline-block py-2 text-teal underline">
                {siteConfig.contact.email}
              </a>
              .
            </p>

            <h2 className="font-display text-lg text-ink">5. Cookies</h2>
            <p>
              Usamos cookies propias y de terceros (Google Analytics) para
              entender cómo se usa el sitio. Puedes deshabilitarlas desde la
              configuración de tu navegador; el sitio seguirá funcionando,
              aunque algunas estadísticas no se registrarán.
            </p>

            <h2 className="font-display text-lg text-ink">6. Contacto</h2>
            <p>
              Para cualquier duda sobre esta política, escríbenos a{" "}
              <a href={`mailto:${siteConfig.contact.email}`} className="-my-2 inline-block py-2 text-teal underline">
                {siteConfig.contact.email}
              </a>{" "}
              o llama al {siteConfig.contact.phones[0]}.
            </p>

            <p className="rounded-xl bg-teal-light/60 p-4 text-xs text-ink-soft">
              Nota interna: este texto es una base editable. Antes de
              publicarlo, se recomienda que sea revisado por el abogado o
              asesor legal del hotel para confirmar que cumple con la
              normativa vigente y con el proveedor de pasarela de pago
              finalmente elegido.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
