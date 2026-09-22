"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import { galleryCategories, galleryImages } from "@/lib/gallery-data";

export function GalleryGrid() {
  const [category, setCategory] = useState<(typeof galleryCategories)[number]>("Todas");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () =>
      category === "Todas"
        ? galleryImages
        : galleryImages.filter((img) => img.category === category),
    [category]
  );

  const active = activeIndex !== null ? filtered[activeIndex] : null;

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {galleryCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => {
              setCategory(cat);
              setActiveIndex(null);
            }}
            className={clsx(
              "rounded-full px-4 py-2 text-sm font-medium transition-[color,background-color,transform] duration-200 ease-out active:scale-[0.96] active:duration-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal",
              category === cat
                ? "bg-teal text-cream"
                : "bg-cream text-ink-soft ring-1 ring-ink/10 hover:text-teal"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
        {filtered.map((img, i) => (
          <button
            key={img.src}
            onClick={() => setActiveIndex(i)}
            className="block w-full [transform:translateZ(0)] isolate overflow-hidden rounded-2xl ring-1 ring-ink/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal"
          >
            <Image
              src={img.src}
              alt={img.alt}
              width={800}
              height={600}
              className="h-auto w-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </button>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/90 p-4"
            onClick={() => setActiveIndex(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative max-h-[85vh] w-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={active.src}
                alt={active.alt}
                width={1600}
                height={1200}
                className="h-auto max-h-[85vh] w-full rounded-2xl object-contain"
              />
              <p className="mt-3 text-center text-sm text-cream/80">{active.alt}</p>
              <button
                aria-label="Cerrar"
                onClick={() => setActiveIndex(null)}
                className="absolute -top-3 -right-3 flex h-9 w-9 items-center justify-center rounded-full bg-cream text-ink"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
