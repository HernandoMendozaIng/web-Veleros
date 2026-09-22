// Datos reales / de referencia del hotel. Centralizados aquí para que
// nombre, contacto, dirección y redes se editen en un solo lugar.
export const siteConfig = {
  name: "Hotel Los Veleros",
  // Razón social real, confirmada en las políticas del motor de reservas
  // (direct-book.com/.../policies): "AGENCIA VIAJA CONMIGO TOURS SAS –
  // OPERADOR HOTEL LOS VELEROS". Se usa en política de privacidad/términos,
  // donde el nombre legal exacto sí importa.
  legalName: "Agencia Viaja Conmigo Tours SAS – Operador Hotel Los Veleros",
  shortName: "Veleros",
  tagline: "Tu refugio caribeño en Santa Marta",
  description:
    "Hotel frente al mar en Pozos Colorados, Santa Marta, a solo 30 metros de la playa y 8 minutos de El Rodadero. Piscina entre jardines tropicales, gastronomía local e internacional y habitaciones familiares.",
  url: "https://www.hotelveleros.co",
  locale: "es_CO",

  contact: {
    phones: ["+57 312 597 8988", "+57 320 300 4316", "+57 312 581 5173"],
    whatsapp: "+573125978988",
    email: "precompraveleros@gmail.com",
    // Segundo correo real visto en el motor de reservas (sección legal).
    legalEmail: "administracion@hotelveleros.co",
  },

  // OJO: dirección pendiente de confirmar con el hotel — el motor de
  // reservas real muestra DOS variantes distintas entre sí ("Calle 80 No.
  // 1A 115" en la página de contacto y "Cl. 80 N 1ª-51" en el texto legal),
  // y un código postal distinto (470006) al que teníamos aquí (470004). No
  // se sobrescribió a ciegas — hay que preguntarle al hotel cuál es la
  // correcta antes de publicar.
  address: {
    streetAddress: "Barrio Bello Horizonte, Pozos Colorados",
    addressLocality: "Santa Marta",
    addressRegion: "Magdalena",
    postalCode: "470004",
    addressCountry: "CO",
    full: "Pozos Colorados, Bello Horizonte, Santa Marta, Magdalena, Colombia",
    note: "A 30 metros del mar y 8 minutos de El Rodadero",
  },

  geo: {
    latitude: 11.1652,
    longitude: -74.2258,
  },

  social: {
    instagram: "https://www.instagram.com/Hotel_Veleros",
    facebook: "https://www.facebook.com/hotelosveleros",
  },

  // No publicar sin confirmar la categoría oficial del hotel (registro
  // hotelero / Booking / Google Business). Un starRating incorrecto en el
  // schema.org es información falsa de cara al huésped y a Google.
  starRating: null as number | null,

  bookingChannels: {
    // Enlaces a motores/canales externos. Se completan con las cuentas
    // reales del hotel antes de publicar.
    bookingCom: "",
    expedia: "",
    airbnb: "",
  },

  analytics: {
    gaMeasurementId: process.env.NEXT_PUBLIC_GA_ID ?? "",
  },

  // Texto único de política de cancelación — verificado contra el motor de
  // reservas real (direct-book.com). Se usa tanto en preguntas frecuentes
  // como en cada página de habitación, para que no queden dos versiones
  // del mismo texto legal-ish que puedan desalinearse con el tiempo.
  policies: {
    cancellation:
      "Puedes cancelar o modificar tu reserva sin costo hasta 72 horas antes de tu llegada (no aplica a tarifas no reembolsables). Si cancelas fuera de ese plazo, se cobra la primera noche más impuestos; si no te presentas sin avisar, se cobra la estadía completa.",
  },
} as const;
