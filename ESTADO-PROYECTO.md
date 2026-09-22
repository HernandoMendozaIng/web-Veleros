# Estado del proyecto — Sitio web Hotel Los Veleros

_Última revisión: 2026-09-07_

Este documento resume dónde va el rediseño del sitio de **Hotel Los Veleros**
(Santa Marta) para retomar el trabajo sin perder contexto: qué está
construido y funcionando, qué falta antes de publicar, y qué decisiones
quedaron pendientes de confirmar con el hotel.

## Stack

Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion.
Sin backend propio ni base de datos: el contenido vive en `src/lib/*.ts` y
las reservas se delegan al motor real que ya usa el hotel
(`direct-book.com`).

> **Nota de control de versiones:** el repositorio local todavía no tiene
> ningún commit — todo el árbol de trabajo está sin trackear en git. Vale la
> pena hacer el commit inicial pronto para no perder el punto de partida.

## Qué está construido y funcionando

- **Páginas (App Router):** inicio, `el-hotel`, `habitaciones` (listado +
  detalle por `[slug]`), `galeria`, `nosotros`, `ubicacion`, `reservar`,
  `preguntas-frecuentes`, `politica-de-privacidad`,
  `terminos-y-condiciones`, `gracias` (post-envío de contacto), `not-found`.
  Cada página exporta su propio `metadata` (título, descripción, canonical).
- **Componentes reutilizables:** `Header`, `Footer`, `PageHero`,
  `HeroBookingBar`, `BookingForm`, `ContactForm`, `RoomCard`, `GalleryGrid`,
  `ReviewsSection`/`ReviewsStack`, `FaqAccordion`, `Breadcrumbs`,
  `MobileStickyCta`, `MuralMotif`, `JsonLd` (schema.org), `Analytics`.
- **Contenido centralizado en `src/lib`:** `site-config.ts` (contacto,
  dirección, redes), `rooms-data.ts` (4 tipos de habitación, verificados
  contra el motor de reservas real), `amenities-data.ts`, `faq-data.ts`,
  `gallery-data.ts`, `reviews-data.ts` (respaldo editorial manual).
- **Reservas:** resuelto sin pasarela de pago propia. `BookingForm`
  mantiene la interfaz propia para elegir fechas/huéspedes y al enviar
  redirige a `direct-book.com` (propiedad real `hotellosvelerosdirect`) con
  esos datos precargados (`src/lib/direct-book.ts`). Verificado que ese
  motor ya maneja inventario y pagos en vivo.
- **Reseñas de Google:** integración con Google Places API
  (`src/lib/google-reviews.ts`) que busca el negocio automáticamente por
  nombre + dirección (no requiere buscar el Place ID a mano). Sin
  `GOOGLE_PLACES_API_KEY` configurada, se muestra un placeholder honesto en
  vez de inventar reseñas.
- **SEO técnico:** metadata por página, `sitemap.ts`, `robots.ts`, `icon.tsx`
  dinámico, datos estructurados (`JsonLd`) con schema.org para hotel.
- **Analytics:** componente listo, condicionado a `NEXT_PUBLIC_GA_ID` — sin
  esa variable no carga nada en desarrollo (para no ensuciar métricas).
- **Imágenes actuales:** 44 archivos en `public/images/` (`hotel-actual/`,
  `rooms/`, `amenities/`, `gallery/`) — son las fotos temporales que entregó
  el hotel.

## Qué falta antes de publicar

1. **Fotografía profesional** — reemplazar las imágenes temporales en
   `public/images/` (mismas rutas, mismo `alt`) cuando el hotel tenga
   fotografía profesional lista.
2. **Formulario de contacto sin envío real** — `src/app/api/contacto/route.ts`
   valida los campos pero solo hace `console.log`; falta conectarlo a un
   envío de correo real (p. ej. Resend o SendGrid) o registrarlo en el CRM
   que se defina. Está marcado como `TODO` explícito en el código.
3. **`GOOGLE_PLACES_API_KEY`** — sin configurarla no aparecen reseñas reales
   de Google. Requiere crear la key en Google Cloud Console (facturación
   activa en la cuenta del hotel, aunque el uso normal suele quedar dentro
   del nivel gratuito).
4. **Confirmar el parámetro `referrer` de direct-book.com** — hoy usa
   `canvas` (nombre de la plataforma del sitio anterior); conviene uno
   nuevo para diferenciar el tráfico del sitio nuevo en los reportes del
   hotel.
5. **Canales de reserva externos** — `siteConfig.bookingChannels`
   (Booking.com, Expedia, Airbnb) está vacío; falta agregar los enlaces
   reales.
6. **`NEXT_PUBLIC_GA_ID`** — falta definirla en el hosting de producción
   para que Analytics funcione. Se detectó además que el Analytics del
   sitio **actual** del hotel no está recolectando datos (404 en la
   petición de seguimiento) — vale la pena confirmar que no han estado
   midiendo tráfico real hasta ahora.
7. **Revisión legal** — los textos de política de privacidad y términos
   están redactados pero deben pasar por el asesor legal del hotel antes
   de publicar.
8. **Imagen Open Graph dedicada** — hoy se usa una foto real del hotel;
   se recomienda diseñar una pieza de 1200×630 con el logo para redes.
9. **Dirección exacta sin confirmar** — el motor de reservas real muestra
   dos variantes distintas entre sí ("Calle 80 No. 1A 115" en la página de
   contacto vs. "Cl. 80 N 1ª-51" en el texto legal) y dos códigos postales
   distintos (470004 vs. 470006). No se sobrescribió a ciegas; hay que
   preguntarle al hotel cuál es la correcta.
10. **Categoría oficial (`starRating`)** — hoy es `null` a propósito; no
    se debe publicar un rating incorrecto en el schema.org sin confirmar el
    registro hotelero / categoría oficial.
11. **Dominio y despliegue de producción** — no hay evidencia todavía de un
    despliegue real (el repo local ni siquiera tiene commits). Falta elegir
    hosting (Vercel es la opción natural para Next.js), conectar el dominio
    `hotelveleros.co` y publicar.
12. **Sin pruebas automatizadas propias** — `playwright` está en
    `devDependencies`, pero solo se usó puntualmente
    (`scripts-db1.mjs`) para auditar el sitio de reservas actual, no hay
    una suite de tests del sitio nuevo.

## Resumen ejecutivo (para retomar rápido)

El sitio está **funcionalmente completo en su mayor parte**: arquitectura,
páginas, componentes, contenido y la decisión de reservas (redirigir a
direct-book.com en vez de construir pagos propios) ya están resueltos y
probados. Lo que queda es sobre todo **contenido real pendiente del hotel**
(fotos, dirección confirmada, categoría oficial, textos legales revisados),
**tres integraciones a activar con variables de entorno** (Analytics,
Google Places, envío de correo del formulario) y **la puesta en producción**
(dominio + hosting + primer commit/deploy).
