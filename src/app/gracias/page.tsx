import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/Button";

export const metadata: Metadata = {
  title: "Gracias",
  description: "Hemos recibido tu solicitud en Hotel Los Veleros.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/gracias" },
};

export default function GraciasPage() {
  return (
    <>
      <Header />
      <main className="flex flex-1 items-center bg-sand py-24">
        <div className="mx-auto max-w-xl px-5 text-center sm:px-8">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-teal-light text-2xl text-teal">
            ✓
          </span>
          <h1 className="mt-6 font-display text-3xl text-ink sm:text-4xl">
            ¡Gracias! Recibimos tu solicitud
          </h1>
          <p className="mt-4 text-ink-soft">
            Uno de nuestros asesores revisará tu mensaje y te responderá
            pronto. Si quieres reservar de inmediato, hazlo directo desde
            nuestra página de disponibilidad.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Button href="/reservar">Reservar ahora</Button>
            <Button href="/" variant="secondary">
              Volver al inicio
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
