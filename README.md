# Hotel Los Veleros — sitio web

Rediseño completo del sitio de Hotel Los Veleros (Santa Marta), construido
con Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion.

## Desarrollo

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # build de producción
npm run lint    # ESLint
```

## Estructura

- `src/app` — rutas (App Router). Cada página exporta su propio `metadata`
  (título único, descripción, canonical).
- `src/components` — componentes de UI reutilizables.
- `src/lib` — datos del sitio y contenido: `site-config.ts` (datos de
  contacto/dirección/redes), `rooms-data.ts`, `amenities-data.ts`,
  `faq-data.ts`, `gallery-data.ts`, `reviews-data.ts`.

## Contenido pendiente antes de publicar

1. **Fotografía profesional** — las imágenes actuales en `public/images/`
   son las fotos temporales que entregó el hotel. Reemplazar por fotografía
   profesional cuando esté lista (mismas rutas, mismo `alt`).
2. **Reseñas reales** — ya está conectada la Google Places API
   (`src/lib/google-reviews.ts`): en cuanto configures `GOOGLE_PLACES_API_KEY`
   en `.env.local`, la sección de huéspedes y el schema.org muestran las
   reseñas y el rating reales de Google Business automáticamente — el Place
   ID se busca solo, por nombre y dirección (`siteConfig`), no hace falta
   encontrarlo a mano. Sin la API key, se ve el placeholder honesto (no se
   inventan reseñas).

   Cómo obtener la API key:
   - Se crea en [Google Cloud Console](https://console.cloud.google.com/),
     habilitando la "Places API" en el proyecto de Google del hotel (requiere
     facturación activa en esa cuenta de Google Cloud, aunque el uso normal
     de un solo sitio suele quedar dentro del nivel gratuito mensual).
   - Una vez creada la key, pégala en `GOOGLE_PLACES_API_KEY` y listo.
   - Si en algún momento la búsqueda automática no encuentra el negocio
     correcto (por ejemplo si hay varios hoteles con nombre parecido cerca),
     se puede fijar el Place ID exacto a mano en `GOOGLE_PLACE_ID` — se
     consigue con la herramienta oficial de Google en
     https://developers.google.com/maps/documentation/places/web-service/place-id
     (es el widget interactivo de la página, no la barra de búsqueda de esa
     web de documentación).
   - Nota: Google Places API solo expone hasta 5 reseñas por negocio (las más
     relevantes según Google), no el listado completo.
   - `src/lib/reviews-data.ts` queda como respaldo editorial manual (por si
     se quiere fijar 1-2 reseñas destacadas de Booking/TripAdvisor a mano) —
     solo con texto real, nunca inventado.
3. **Reservas y pago** — ✅ resuelto, sin pasarela propia. El hotel ya usa
   [direct-book.com](https://direct-book.com) (propiedad
   `hotellosvelerosdirect`) como motor de reservas real, con inventario y
   pagos en vivo — verificado probando el botón "Reservar ahora" del sitio
   actual. En vez de construir un sistema de pagos desde cero, `BookingForm`
   (página `/reservar`) mantiene nuestra propia interfaz para elegir fechas y
   huéspedes, y al enviar redirige a `direct-book.com` con esos datos ya
   completados (`src/lib/direct-book.ts`). Pendiente solo confirmar con el
   hotel el valor correcto del parámetro `referrer` (hoy usa `canvas`, el
   nombre de la plataforma del sitio anterior — puede que convenga uno nuevo
   para diferenciar el tráfico del sitio nuevo en sus reportes).
4. **Canales de reserva externos** (Booking.com, Expedia, Airbnb) — agregar
   los enlaces reales en `siteConfig.bookingChannels`.
5. **Google Analytics** — definir `NEXT_PUBLIC_GA_ID` en el hosting (ver
   `.env.example`). Sin esa variable, el componente `Analytics` no carga
   nada (para no ensuciar las estadísticas en desarrollo). Nota: se detectó
   que el Analytics del sitio **actual** no está recolectando datos (la
   petición de seguimiento devuelve 404) — vale la pena confirmar que el
   hotel no ha estado midiendo tráfico real.
6. **Política de privacidad / términos** — textos base incluidos; deben
   revisarse con el asesor legal del hotel antes de publicar. Como el pago
   ahora ocurre en direct-book.com (no en este sitio), el texto sobre manejo
   de datos de tarjeta ya es más simple: este sitio nunca los toca.
7. **Imagen social (Open Graph)** — hoy usa una foto real del hotel; se
   recomienda diseñar una imagen de 1200×630 con el logo para redes.
