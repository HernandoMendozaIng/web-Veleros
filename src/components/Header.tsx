"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { siteConfig } from "@/lib/site-config";
import { Button } from "./Button";

const navLinks = [
  { href: "/habitaciones", label: "Habitaciones" },
  { href: "/el-hotel", label: "El hotel" },
  { href: "/galeria", label: "Galería" },
  { href: "/ubicacion", label: "Ubicación" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/preguntas-frecuentes", label: "Preguntas frecuentes" },
];

export function Header({ transparent = false }: { transparent?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!transparent) return;
    // Umbral generoso a propósito: el header debe seguir leyéndose como
    // vidrio sobre la foto mientras se recorre el hero, no cambiar a sólido
    // apenas se mueve el scroll un poco.
    const onScroll = () => setScrolled(window.scrollY > 240);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [transparent]);

  const solid = !transparent || scrolled || menuOpen;

  return (
    <header
      className={clsx(
        "sticky top-0 z-50 transition-colors duration-500 ease-out",
        solid ? "bg-sand/95 backdrop-blur border-b border-ink/10" : "glass-hero"
      )}
    >
      <div className="relative mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-4 px-5 py-4 sm:px-8">
        {/* Izquierda: menú desplegable (todas las pantallas) */}
        <div className="justify-self-start">
          <button
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className={clsx(
              "flex h-10 w-10 items-center justify-center rounded-full border transition-colors",
              solid ? "border-ink/15 text-ink" : "border-cream/50 text-cream"
            )}
          >
            <span className="sr-only">Menú</span>
            {menuOpen ? (
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
                <path d="M1 1l16 16M17 1L1 17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden>
                <path d="M0 1h18M0 7h18M0 13h18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            )}
          </button>

          {menuOpen && (
            <>
              {/* Capa para cerrar el menú al hacer clic fuera */}
              <button
                aria-hidden
                tabIndex={-1}
                onClick={() => setMenuOpen(false)}
                className="fixed inset-0 z-40 cursor-default"
              />
              <nav className="glass-light absolute left-0 top-full z-50 mt-3 w-72 max-w-[calc(100vw-2.5rem)] rounded-2xl p-2 shadow-xl">
                <ul className="flex flex-col gap-0.5">
                  {navLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        className="block rounded-xl px-3 py-2.5 text-sm font-medium text-ink hover:bg-teal-light hover:text-teal"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="mt-2 border-t border-ink/10 p-2 pb-0 pt-3 lg:hidden">
                  <Button href="/reservar" className="w-full">
                    Reservar ahora
                  </Button>
                </div>
              </nav>
            </>
          )}
        </div>

        {/* Centro: marca */}
        <Link
          href="/"
          className={clsx(
            "justify-self-center py-2.5 font-display text-xl tracking-wide",
            solid ? "text-ink" : "text-cream"
          )}
        >
          {siteConfig.shortName}
        </Link>

        {/* Derecha: reservar */}
        <div className="hidden justify-self-end lg:block">
          <Button href="/reservar" variant={solid ? "primary" : "ghost"}>
            Reservar ahora
          </Button>
        </div>
      </div>
    </header>
  );
}
