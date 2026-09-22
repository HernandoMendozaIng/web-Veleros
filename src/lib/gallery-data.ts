export type GalleryImage = {
  src: string;
  alt: string;
  category: "Habitaciones" | "Piscina" | "Gastronomía" | "Hotel" | "Entorno";
};

export const galleryImages: GalleryImage[] = [
  { src: "/images/gallery/playa.webp", alt: "Playa frente a Hotel Los Veleros al atardecer", category: "Entorno" },
  { src: "/images/amenities/piscina.webp", alt: "Piscina de Hotel Los Veleros al anochecer", category: "Piscina" },
  { src: "/images/gallery/piscina-2.webp", alt: "Piscina rodeada de jardines tropicales", category: "Piscina" },
  { src: "/images/gallery/piscina-3.webp", alt: "Zona de piscina de Hotel Los Veleros", category: "Piscina" },
  { src: "/images/rooms/standard-doble-1.webp", alt: "Habitación Standard Doble", category: "Habitaciones" },
  { src: "/images/rooms/standard-triple-1.webp", alt: "Habitación Standard Triple", category: "Habitaciones" },
  { src: "/images/rooms/standard-cuadruple-1.webp", alt: "Habitación Standard Cuádruple", category: "Habitaciones" },
  { src: "/images/amenities/restaurante.webp", alt: "Restaurante bajo quiosco de palma", category: "Gastronomía" },
  { src: "/images/gallery/comida-1.webp", alt: "Pizza artesanal servida en el restaurante del hotel", category: "Gastronomía" },
  { src: "/images/gallery/comida-2.webp", alt: "Plato de carne a la parrilla con papas", category: "Gastronomía" },
  { src: "/images/gallery/comida-3.webp", alt: "Ceviche con patacones servido junto al manglar", category: "Gastronomía" },
  { src: "/images/amenities/mangle.webp", alt: "Puente de madera sobre el manglar del hotel", category: "Entorno" },
  { src: "/images/amenities/coworking.webp", alt: "Zona de estar y coworking con murales tropicales", category: "Hotel" },
  { src: "/images/amenities/terraza.webp", alt: "Pasillos y terrazas de las habitaciones", category: "Hotel" },
  { src: "/images/gallery/fachada.jpg", alt: "Fachada de entrada de Hotel Los Veleros", category: "Hotel" },
];

export const galleryCategories = [
  "Todas",
  "Habitaciones",
  "Piscina",
  "Gastronomía",
  "Hotel",
  "Entorno",
] as const;
