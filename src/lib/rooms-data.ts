export type Room = {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  capacity: number;
  beds: string;
  // Opcional: el motor de reservas real no publica el tamaño de esta
  // habitación (a diferencia de las otras 3, que sí lo muestran).
  sizeM2?: number;
  bathrooms: number;
  view: string;
  smoking: string;
  images: string[];
  // Solo servicios adicionales (wifi, TV, ropa de cama, etc.) — baño,
  // vista y política de fumadores ya son campos propios arriba, para no
  // repetir el mismo dato en dos formatos distintos.
  amenities: string[];
};

// Capacidad, tamaño (m²), baños, vista, política de fumadores y servicios
// verificados contra el motor de reservas real del hotel (direct-book.com)
// — no estimadas. Cada habitación solo lista los servicios que el motor de
// reservas confirma para ella (por eso Standard Cuádruple, por ejemplo,
// tiene menos servicios que las demás: es lo que el hotel reporta ahí).
export const rooms: Room[] = [
  {
    slug: "standard-doble",
    name: "Standard Doble",
    shortDescription: "Ideal para parejas, con cama doble y todo lo esencial.",
    description:
      "Habitación cómoda pensada para dos personas, con cama doble, aire acondicionado y baño privado. Vista al patio. El punto de partida perfecto para descansar después de un día de playa.",
    capacity: 2,
    beds: "1 cama doble",
    sizeM2: 10,
    bathrooms: 1,
    view: "Vista al patio",
    smoking: "No fumadores",
    images: ["/images/rooms/standard-doble-1.webp"],
    amenities: ["Aire acondicionado", "WiFi", "Ropa de cama y toallas"],
  },
  {
    slug: "standard-triple",
    name: "Standard Triple",
    shortDescription: "Una cama doble y una sencilla, a gusto para tres.",
    description:
      "Pensada para grupos pequeños o familias cortas: combina una cama doble y una individual, con vista a la ciudad y la misma cercanía al mar que el resto del hotel.",
    capacity: 3,
    beds: "1 cama doble + 1 sencilla",
    sizeM2: 15,
    bathrooms: 1,
    view: "Vista a la ciudad",
    smoking: "No fumadores",
    images: ["/images/rooms/standard-triple-1.webp"],
    amenities: ["Aire acondicionado", "WiFi", "TV por cable"],
  },
  {
    slug: "standard-cuadruple",
    name: "Standard Cuádruple",
    shortDescription: "Cama doble y litera, perfecta para familias y grupos.",
    description:
      "La opción más amplia para grupos de 4: cama doble y litera, con vista a la ciudad, para que la familia completa se hospede junta sin perder comodidad ni espacio.",
    capacity: 4,
    beds: "1 cama doble + 1 litera",
    sizeM2: 20,
    bathrooms: 1,
    view: "Vista a la ciudad",
    smoking: "No fumadores",
    images: ["/images/rooms/standard-cuadruple-1.webp"],
    amenities: ["Aire acondicionado"],
  },
  {
    slug: "standard-quintuple",
    name: "Standard Quíntuple",
    shortDescription: "Cama doble, individual y litera — para grupos de hasta 5.",
    description:
      "La habitación más grande de Veleros: una cama doble, una individual y una litera, con vista al patio y armarios propios. Ideal para grupos grandes o familias numerosas.",
    capacity: 5,
    beds: "1 cama doble + 1 sencilla + 1 litera",
    bathrooms: 1,
    view: "Vista al patio",
    smoking: "No fumadores",
    images: ["/images/rooms/standard-quintuple-1.webp"],
    amenities: ["Aire acondicionado", "WiFi", "TV por cable", "Armarios en la habitación"],
  },
];

export function getRoomBySlug(slug: string) {
  return rooms.find((room) => room.slug === slug);
}
