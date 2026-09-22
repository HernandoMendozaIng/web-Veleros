export type Review = {
  author: string;
  rating: number;
  text: string;
  source: "Google" | "Booking.com" | "TripAdvisor";
  tripType?: string;
  highlights?: string[];
  subratings?: { habitaciones: number; servicio: number; ubicacion: number };
};

// Respaldo editorial manual: reseñas reales pegadas a mano (copiadas
// literalmente de Google Business por quien gestiona el sitio) para cuando
// la Places API no esté configurada. `ReviewsSection` prioriza las reseñas
// en vivo de `src/lib/google-reviews.ts` y solo cae aquí si esa API no
// devuelve resultados.
//
// Google no incluyó el nombre del huésped en el texto copiado (solo nombres
// de personal del hotel, mencionados dentro de una reseña) — por eso el
// autor queda como "Huésped en Google" en vez de inventar un nombre. Si se
// consiguen los nombres reales más adelante, reemplazar aquí.
export const reviews: Review[] = [
  {
    author: "Huésped en Google",
    rating: 5,
    source: "Google",
    tripType: "Vacaciones · En pareja",
    highlights: ["Romántico", "Tranquilo", "Buen precio"],
    subratings: { habitaciones: 5, servicio: 5, ubicacion: 5 },
    text: "Un lugar muy tranquilo, romántico y agradable. Cuenta con piscina y los colaboradores del hotel muy amables. El aire de la habitación tuvo algo de problemas pero al menos refrescó la habitación en la noche. A una cuadra el camino a la playa y llegan tours con extranjeros al hotel. Si me preguntan yo volvería a ir a ese hotel. El baño amplio, las habitaciones espaciosas, balcón con hamacas con vista a la calle. Adentro vi que se pueden guardar los carros. Muy recomendable y la verdad precios económicos.",
  },
  {
    author: "Huésped en Google",
    rating: 5,
    source: "Google",
    tripType: "Vacaciones · En pareja",
    highlights: ["Romántico", "Tranquilo", "Apto para niños", "Buen precio"],
    subratings: { habitaciones: 5, servicio: 5, ubicacion: 5 },
    text: "¡Me encantó! Podría vivir ahí 🤗 Bien aseado, habitaciones amplias con camas cómodas, el aire enfría perfecto, el balcón con hamaca le da un toque extra. A 1 cuadra de la mejor playa cerca de la ciudad, además es una playa semi privada, se llena menos. Muy económico para estar en una zona de hoteles 5 estrellas. La piscina es limpia y segura, abierta hasta las 8pm. Los desayunos llenan y son ricos. Hay 3 almacenes cerca donde comprar comida, licor, etc.",
  },
  {
    author: "Huésped en Google",
    rating: 5,
    source: "Google",
    subratings: { habitaciones: 5, servicio: 5, ubicacion: 5 },
    text: "La atención del personal del hotel es excelente, además las habitaciones son cómodas, amplias, aseadas, la comida es deliciosa y la ubicación es la mejor del sector.",
  },
  {
    author: "Huésped en Google",
    rating: 5,
    source: "Google",
    subratings: { habitaciones: 5, servicio: 5, ubicacion: 5 },
    text: "Estuve hace 2 días en sus instalaciones, lo que más me gustó es la excelente atención, la amabilidad del personal, la comida súper rica, disfruté de la piscina y lo más chévere es que el mar está súper cerca. Recomiendo el hotel por todo.",
  },
  {
    author: "Huésped en Google",
    rating: 5,
    source: "Google",
    text: "Hace dos días tuve la oportunidad de visitar el restaurante de Hotel Veleros, una excelente atención, la playa queda muy cerca y las pizzas nos encantaron. Le dije a la administradora que con gusto vuelvo a visitarlos. La Sra. Dianys muy amable, y la mesera María José también.",
  },
  {
    author: "Huésped en Google",
    rating: 4,
    source: "Google",
    tripType: "Vacaciones · Familiar",
    highlights: ["Apto para niños"],
    subratings: { habitaciones: 4, servicio: 4, ubicacion: 5 },
    text: "La ubicación es excelente, queda junto a una playa hermosa. El restaurante y la piscina son excelentes. La habitación está bien, faltan unos detalles de mantenimiento pero está bien.",
  },
];

// Solo se debe publicar un AggregateRating en el schema.org cuando estos
// valores sean reales y representen el total de reseñas de Google (no un
// promedio de esta muestra parcial pegada a mano). Se deja en null a
// propósito — solo la Places API en vivo puede llenarlo correctamente.
export const aggregateRating: { ratingValue: number; reviewCount: number } | null = null;
