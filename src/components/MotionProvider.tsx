"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

// La mayoría del movimiento del sitio corre por Framer Motion (Reveal,
// HomeHero, GalleryGrid, ReviewsStack), no por CSS. El bloque
// `@media (prefers-reduced-motion: reduce)` en globals.css solo alcanza
// transiciones/animaciones CSS — nunca llega a Framer Motion. Este
// provider es el único punto que sí lo cubre, para todo el sitio a la vez.
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
