import { NextResponse } from "next/server";

// TODO: enviar el mensaje al correo del hotel (p. ej. con Resend/SendGrid)
// o registrarlo en el CRM que se defina.
export async function POST(request: Request) {
  const body = await request.json();

  if (!body.nombre || !body.email || !body.mensaje) {
    return NextResponse.json(
      { ok: false, error: "Nombre, correo y mensaje son obligatorios." },
      { status: 400 }
    );
  }

  console.log("Nuevo mensaje de contacto:", body);
  return NextResponse.json({ ok: true });
}
