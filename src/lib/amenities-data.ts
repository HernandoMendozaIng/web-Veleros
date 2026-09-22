export type Amenity = {
  slug: string;
  name: string;
  description: string;
  image: string;
};

export const amenities: Amenity[] = [
  {
    slug: "piscina",
    name: "Piscina entre jardines",
    description:
      "Piscina al aire libre rodeada de vegetación tropical y murales locales, abierta todo el día para refrescarte entre salidas a la playa.",
    image: "/images/amenities/piscina.webp",
  },
  {
    slug: "restaurante",
    name: "Restaurante & bar",
    description:
      "Cocina local e internacional bajo un quiosco de palma frente a la piscina: desayunos, almuerzos, cenas y coctelería caribeña.",
    image: "/images/amenities/restaurante.webp",
  },
  {
    slug: "manglar",
    name: "Sendero de manglar",
    description:
      "Un puente de madera cruza el pequeño manglar del hotel, un rincón verde y tranquilo a pocos pasos de las habitaciones.",
    image: "/images/amenities/mangle.webp",
  },
  {
    slug: "coworking",
    name: "Zona de estar & coworking",
    description:
      "Un lounge techado con hamacas y sofás, ideal para trabajar con buena conexión WiFi o simplemente desconectar en la sombra.",
    image: "/images/amenities/coworking.webp",
  },
  {
    slug: "salones",
    name: "Salón de eventos",
    description: "Espacio para reuniones y eventos con capacidad hasta 50 personas.",
    image: "/images/amenities/terraza.webp",
  },
  {
    slug: "parqueadero",
    name: "Parqueadero",
    description: "Parqueadero disponible para huéspedes dentro del hotel.",
    image: "/images/amenities/parqueadero.webp",
  },
];
