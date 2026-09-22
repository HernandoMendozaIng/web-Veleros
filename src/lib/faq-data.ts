import { siteConfig } from "./site-config";

export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: "¿A qué distancia está Hotel Los Veleros de la playa y de El Rodadero?",
    answer:
      "El hotel está a solo 30 metros del mar, en el sector de Pozos Colorados, y a unos 8 minutos en carro de El Rodadero.",
  },
  {
    question: "¿Cuál es el horario de check-in y check-out?",
    answer:
      "El check-in es a partir de las 3:00 p.m. y el check-out hasta las 12:00 m. Si necesitas otro horario, escríbenos antes de tu llegada y lo revisamos según disponibilidad.",
  },
  {
    question: "¿El hotel tiene piscina y restaurante?",
    answer:
      "Sí. Contamos con piscina al aire libre rodeada de jardines tropicales y un restaurante-bar con cocina local e internacional, abierto para huéspedes y visitantes.",
  },
  {
    question: "¿Cómo puedo pagar mi reserva?",
    answer:
      "Reserva en línea desde nuestro sitio: te llevamos a nuestro sistema oficial de reservas, con pago seguro y disponibilidad en tiempo real. También puedes coordinar el pago directamente con el hotel por WhatsApp.",
  },
  {
    question: "¿Aceptan mascotas?",
    answer:
      "Sí, Hotel Los Veleros es pet-friendly. Cuéntanos que viajas con tu mascota al reservar para preparar la habitación adecuada.",
  },
  {
    question: "¿Cuál es la política de cancelación?",
    answer: siteConfig.policies.cancellation,
  },
  {
    question: "¿Pueden alojarse niños? ¿Tienen cunas o camas supletorias?",
    answer:
      "Sí, los niños son bienvenidos. Por ahora no contamos con cunas ni camas supletorias adicionales — cuéntanos las edades al reservar para recomendarte la habitación más adecuada.",
  },
];
