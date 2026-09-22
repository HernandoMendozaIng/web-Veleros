"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { getRoomBySlug } from "@/lib/rooms-data";
import { buildDirectBookUrl } from "@/lib/direct-book";
import { siteConfig } from "@/lib/site-config";

export function BookingForm() {
  const searchParams = useSearchParams();
  const roomSlug = searchParams.get("habitacion");
  const room = roomSlug ? getRoomBySlug(roomSlug) : undefined;

  const [checkIn, setCheckIn] = useState(searchParams.get("checkIn") ?? "");
  const [checkOut, setCheckOut] = useState(searchParams.get("checkOut") ?? "");
  const [adultos, setAdultos] = useState(
    Number(searchParams.get("adultos") ?? searchParams.get("huespedes") ?? 2)
  );
  const [ninos, setNinos] = useState(Number(searchParams.get("ninos") ?? 0));
  const wantsPet = searchParams.get("mascota") === "1";

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const url = buildDirectBookUrl({ checkIn, checkOut, adults: adultos, children: ninos });
    window.location.href = url;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {room && (
        <p className="rounded-xl bg-teal-light/60 px-4 py-3 text-sm text-ink-soft">
          Buscando disponibilidad para <strong className="text-ink">{room.name}</strong>.
          El sistema de reservas te mostrará esta y otras habitaciones con
          disponibilidad real para tus fechas.
        </p>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Fecha de llegada" value={checkIn} onChange={setCheckIn} required />
        <Field label="Fecha de salida" value={checkOut} onChange={setCheckOut} required />
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink">Adultos</label>
          <input
            type="number"
            min={1}
            max={8}
            value={adultos}
            onChange={(e) => setAdultos(Number(e.target.value))}
            className="w-full rounded-xl border border-ink/15 bg-cream px-4 py-3 text-sm text-ink outline-none transition-shadow focus:border-teal focus:ring-4 focus:ring-teal/15"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-ink">Niños</label>
          <input
            type="number"
            min={0}
            max={6}
            value={ninos}
            onChange={(e) => setNinos(Number(e.target.value))}
            className="w-full rounded-xl border border-ink/15 bg-cream px-4 py-3 text-sm text-ink outline-none transition-shadow focus:border-teal focus:ring-4 focus:ring-teal/15"
          />
        </div>
      </div>

      {wantsPet && (
        <p className="text-sm text-ink-soft">
          Vi que viajas con mascota — coméntalo al finalizar tu reserva, o{" "}
          <a
            href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/[^0-9]/g, "")}`}
            className="font-medium text-teal underline"
          >
            escríbenos por WhatsApp
          </a>{" "}
          para confirmar las condiciones antes de pagar.
        </p>
      )}

      <button
        type="submit"
        className="w-full rounded-full bg-teal px-6 py-3.5 text-sm font-semibold text-cream transition-[background-color,transform] duration-200 ease-out hover:bg-teal-dark active:scale-[0.98] active:duration-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-dark"
      >
        Ver disponibilidad real y reservar
      </button>
      <p className="text-center text-xs text-ink-soft">
        Te llevamos a nuestro sistema oficial de reservas (pagos seguros,
        precios y disponibilidad en tiempo real). Al continuar aceptas
        nuestra{" "}
        <a href="/politica-de-privacidad" className="underline hover:text-teal">
          política de privacidad
        </a>
        .
      </p>
    </form>
  );
}

function Field({
  label,
  value,
  onChange,
  required = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-ink">{label}</label>
      <input
        type="date"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="w-full rounded-xl border border-ink/15 bg-cream px-4 py-3 text-sm text-ink outline-none transition-shadow focus:border-teal focus:ring-4 focus:ring-teal/15"
      />
    </div>
  );
}
