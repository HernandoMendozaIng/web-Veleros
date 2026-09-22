import Image from "next/image";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/Button";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="relative flex flex-1 items-center overflow-hidden bg-ink py-24">
        <Image
          src="/images/gallery/playa.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div className="relative z-10 mx-auto max-w-xl px-5 text-center sm:px-8">
          <p className="font-display text-7xl text-cream">404</p>
          <h1 className="mt-4 font-display text-2xl text-cream sm:text-3xl">
            Esta ola te llevó a un lugar que no existe
          </h1>
          <p className="mt-4 text-cream/80">
            La página que buscas se movió o ya no está disponible. Vuelve al
            inicio o explora nuestras habitaciones.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Button href="/">Volver al inicio</Button>
            <Button href="/habitaciones" variant="ghost">
              Ver habitaciones
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
