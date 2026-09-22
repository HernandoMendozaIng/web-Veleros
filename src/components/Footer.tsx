import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

const columns = [
  {
    title: "Hotel",
    links: [
      { href: "/habitaciones", label: "Habitaciones" },
      { href: "/el-hotel", label: "El hotel" },
      { href: "/galeria", label: "Galería" },
      { href: "/nosotros", label: "Nosotros" },
    ],
  },
  {
    title: "Ayuda",
    links: [
      { href: "/preguntas-frecuentes", label: "Preguntas frecuentes" },
      { href: "/ubicacion", label: "Ubicación y contacto" },
      { href: "/reservar", label: "Reservar" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/politica-de-privacidad", label: "Política de privacidad" },
      { href: "/terminos-y-condiciones", label: "Términos y condiciones" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-ink text-cream/80">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <p className="font-display text-2xl text-cream">{siteConfig.shortName}</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed">
              {siteConfig.description}
            </p>
            <div className="mt-5 flex gap-4">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-block -my-2 py-2 text-sm underline decoration-cream/30 underline-offset-4 hover:text-cream hover:decoration-cream"
              >
                Instagram
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noreferrer"
                className="inline-block -my-2 py-2 text-sm underline decoration-cream/30 underline-offset-4 hover:text-cream hover:decoration-cream"
              >
                Facebook
              </a>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/50">
                {col.title}
              </p>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-block -my-2 py-2 text-sm hover:text-cream"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cream/50">
              Contacto
            </p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>{siteConfig.address.full}</li>
              <li>
                <a
                  href={`tel:${siteConfig.contact.phones[0].replace(/\s/g, "")}`}
                  className="inline-block -my-2 py-2 hover:text-cream"
                >
                  {siteConfig.contact.phones[0]}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-block -my-2 py-2 hover:text-cream"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-cream/10 pt-6 text-xs text-cream/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}. Todos los derechos reservados.
          </p>
          <p>Pozos Colorados, Santa Marta, Colombia</p>
        </div>
      </div>
    </footer>
  );
}
