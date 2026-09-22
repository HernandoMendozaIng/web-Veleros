"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function ContactForm() {
  const router = useRouter();
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setError(null);

    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());

    try {
      const res = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error ?? "Error al enviar.");
      router.push("/gracias?tipo=contacto");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Ocurrió un error inesperado.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="mb-1.5 block text-sm font-medium text-ink">Nombre</label>
        <input
          name="nombre"
          required
          className="w-full rounded-xl border border-ink/15 bg-sand px-4 py-3 text-sm text-ink outline-none transition-shadow focus:border-teal focus:ring-4 focus:ring-teal/15"
        />
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium text-ink">Correo electrónico</label>
        <input
          name="email"
          type="email"
          required
          className="w-full rounded-xl border border-ink/15 bg-sand px-4 py-3 text-sm text-ink outline-none transition-shadow focus:border-teal focus:ring-4 focus:ring-teal/15"
        />
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium text-ink">Mensaje</label>
        <textarea
          name="mensaje"
          rows={4}
          required
          className="w-full rounded-xl border border-ink/15 bg-sand px-4 py-3 text-sm text-ink outline-none transition-shadow focus:border-teal focus:ring-4 focus:ring-teal/15"
        />
      </div>
      {error && <p className="text-sm text-coral">{error}</p>}
      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full rounded-full bg-teal px-6 py-3 text-sm font-semibold text-cream transition-[background-color,transform] duration-200 ease-out hover:bg-teal-dark active:scale-[0.98] active:duration-100 disabled:opacity-60 disabled:active:scale-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-dark"
      >
        {status === "loading" ? "Enviando…" : "Enviar mensaje"}
      </button>
    </form>
  );
}
