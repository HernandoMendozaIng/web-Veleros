"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import { HeroBookingBar } from "./HeroBookingBar";
import { siteConfig } from "@/lib/site-config";

const textGroup: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { delayChildren: 0.15, staggerChildren: 0.15 },
  },
};

const textItem: Variants = {
  hidden: { opacity: 0, y: -24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 60, damping: 14 },
  },
};

const barGroup: Variants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 40, damping: 13, delay: 0.55 },
  },
};

export function HomeHero() {
  return (
    <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center px-5 py-10 sm:px-8 sm:py-14">
      <motion.div
        variants={textGroup}
        initial="hidden"
        animate="visible"
        className="flex max-w-2xl flex-col items-center text-center"
      >
        <motion.p
          variants={textItem}
          className="text-xs font-semibold uppercase tracking-[0.3em] text-cream/90 drop-shadow-[0_1px_6px_rgba(0,0,0,0.45)]"
        >
          Pozos Colorados · Santa Marta
        </motion.p>
        <motion.h1
          variants={textItem}
          className="font-hero mt-4 max-w-full text-4xl italic leading-[1.05] text-cream drop-shadow-[0_2px_16px_rgba(0,0,0,0.55)] sm:text-6xl lg:max-w-none lg:whitespace-nowrap lg:text-7xl"
        >
          Frente al Caribe, a tu ritmo.
        </motion.h1>
        <motion.p
          variants={textItem}
          className="mt-5 max-w-lg text-base leading-relaxed text-cream/90 drop-shadow-[0_1px_6px_rgba(0,0,0,0.4)] sm:text-lg"
        >
          {siteConfig.tagline}: a 30 metros del mar y 8 minutos de El
          Rodadero, con piscina entre jardines tropicales y la calidez de
          siempre.
        </motion.p>
      </motion.div>

      <motion.div
        variants={barGroup}
        initial="hidden"
        animate="visible"
        className="mt-10 w-full text-center"
      >
        <HeroBookingBar />
        <Link
          href="/habitaciones"
          className="mt-4 inline-block text-sm text-cream/80 underline decoration-cream/40 underline-offset-4 hover:text-cream"
        >
          o mira todas las habitaciones →
        </Link>
      </motion.div>
    </div>
  );
}
