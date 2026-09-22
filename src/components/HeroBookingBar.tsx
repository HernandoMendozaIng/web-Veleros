"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import clsx from "clsx";
import { rooms } from "@/lib/rooms-data";

export function HeroBookingBar() {
  const router = useRouter();
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [habitacion, setHabitacion] = useState(rooms[0].slug);
  const [adultos, setAdultos] = useState(2);
  const [ninos, setNinos] = useState(0);
  const [mascota, setMascota] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const params = new URLSearchParams({
      habitacion,
      adultos: String(adultos),
      ninos: String(ninos),
    });
    if (checkIn) params.set("checkIn", checkIn);
    if (checkOut) params.set("checkOut", checkOut);
    if (mascota) params.set("mascota", "1");
    router.push(`/reservar?${params.toString()}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="glass-dark flex w-full flex-col gap-2 rounded-3xl p-2 xl:flex-row xl:items-center xl:rounded-full"
    >
      <Field label="Habitación" wide>
        <select
          value={habitacion}
          onChange={(e) => setHabitacion(e.target.value)}
          style={{ colorScheme: "dark" }}
          className="w-full bg-transparent text-sm font-medium text-cream outline-none"
        >
          {rooms.map((room) => (
            <option key={room.slug} value={room.slug}>
              {room.name}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Llegada">
        <input
          type="date"
          value={checkIn}
          onChange={(e) => setCheckIn(e.target.value)}
          style={{ colorScheme: "dark" }}
          className="w-full bg-transparent text-sm font-medium text-cream outline-none [&::-webkit-calendar-picker-indicator]:opacity-70"
        />
      </Field>

      <Field label="Salida">
        <input
          type="date"
          value={checkOut}
          onChange={(e) => setCheckOut(e.target.value)}
          style={{ colorScheme: "dark" }}
          className="w-full bg-transparent text-sm font-medium text-cream outline-none [&::-webkit-calendar-picker-indicator]:opacity-70"
        />
      </Field>

      <Field label="Adultos">
        <input
          type="number"
          min={1}
          max={8}
          value={adultos}
          onChange={(e) => setAdultos(Number(e.target.value))}
          className="w-10 bg-transparent text-sm font-medium text-cream outline-none"
        />
      </Field>

      <Field label="Niños">
        <div className="flex items-center justify-between gap-3">
          <input
            type="number"
            min={0}
            max={6}
            value={ninos}
            onChange={(e) => setNinos(Number(e.target.value))}
            className="w-10 bg-transparent text-sm font-medium text-cream outline-none"
          />
          <label className="-my-2 flex min-h-11 shrink-0 items-center gap-1.5 py-2 text-xs text-cream/70">
            <input
              type="checkbox"
              checked={mascota}
              onChange={(e) => setMascota(e.target.checked)}
              className="h-3.5 w-3.5 rounded-sm accent-teal"
            />
            Mascota
          </label>
        </div>
      </Field>

      <button
        type="submit"
        className="flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-teal px-6 py-3.5 text-sm font-semibold text-cream shadow-sm shadow-teal/30 transition-[background-color,transform] duration-200 ease-out hover:bg-teal-dark active:scale-[0.98] active:duration-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream xl:rounded-full"
      >
        Buscar disponibilidad
        <span aria-hidden>→</span>
      </button>
    </form>
  );
}

function Field({
  label,
  children,
  wide = false,
}: {
  label: string;
  children: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <div
      className={clsx(
        "glass-chip rounded-2xl px-5 py-3 xl:rounded-full",
        wide ? "flex-[1.6]" : "flex-1"
      )}
    >
      <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-cream/55">
        {label}
      </p>
      <div className="mt-1">{children}</div>
    </div>
  );
}
