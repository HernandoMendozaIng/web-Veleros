// El hotel ya usa direct-book.com como motor de reservas real (inventario,
// precios y pagos en vivo) — confirmado por el hotel y verificado probando
// el botón "Reservar ahora" del sitio actual. En vez de construir un sistema
// de pagos propio desde cero, el sitio nuevo mantiene su propia interfaz
// (selección de fechas/huéspedes con nuestro diseño) y solo entrega el
// control a direct-book.com para el paso final: ver disponibilidad real y
// pagar. Ahí es donde vive el inventario, no en este sitio.
const PROPERTY_ID = "hotellosvelerosdirect";

export function buildDirectBookUrl({
  checkIn,
  checkOut,
  adults = 2,
  children = 0,
}: {
  checkIn?: string;
  checkOut?: string;
  adults?: number;
  children?: number;
}) {
  const parts = [
    "locale=es",
    // TODO: confirmar con el hotel si "referrer" debe distinguir el tráfico
    // que viene del sitio nuevo (por ejemplo "referrer=veleros-web") en vez
    // de "canvas", que es el nombre de la plataforma del sitio anterior.
    "referrer=canvas",
    `items[0][adults]=${Math.max(1, adults)}`,
    `items[0][children]=${Math.max(0, children)}`,
    "items[0][infants]=0",
    "currency=COP",
    checkIn ? `checkInDate=${checkIn}` : null,
    checkOut ? `checkOutDate=${checkOut}` : null,
    "trackPage=yes",
  ].filter(Boolean);

  return `https://direct-book.com/properties/${PROPERTY_ID}?${parts.join("&")}`;
}
