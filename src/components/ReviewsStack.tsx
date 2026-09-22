"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion, type PanInfo } from "framer-motion";

export type StackReview = {
  author: string;
  rating: number;
  text: string;
  source: string;
  tripType?: string;
  highlights?: string[];
  subratings?: { habitaciones: number; servicio: number; ubicacion: number };
};

const VISIBLE_DEPTH = 4;
const AUTO_MS = 5500;

export function ReviewsStack({ reviews }: { reviews: StackReview[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (paused || reviews.length <= 1) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % reviews.length);
    }, AUTO_MS);
    return () => clearInterval(id);
  }, [paused, reviews.length]);

  if (reviews.length === 0) return null;

  const current = reviews[index];
  const goNext = () => setIndex((i) => (i + 1) % reviews.length);
  const goPrev = () => setIndex((i) => (i - 1 + reviews.length) % reviews.length);

  function handleDragEnd(_: unknown, info: PanInfo) {
    const SWIPE_DISTANCE = 90;
    const SWIPE_VELOCITY = 500;
    if (info.offset.x < -SWIPE_DISTANCE || info.velocity.x < -SWIPE_VELOCITY) {
      goNext();
    } else if (info.offset.x > SWIPE_DISTANCE || info.velocity.x > SWIPE_VELOCITY) {
      goPrev();
    }
    setPaused(false);
  }

  return (
    <div
      className="relative mx-auto mt-12 max-w-xl"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Región accesible: anuncia la reseña visible sin depender del efecto visual */}
      <p className="sr-only" aria-live="polite">
        {current.author}: {current.text}
      </p>

      <div className="relative h-[340px] sm:h-[300px]" aria-hidden>
        {reviews.map((review, i) => {
          const distance = (i - index + reviews.length) % reviews.length;
          if (distance >= VISIBLE_DEPTH) return null;

          const target = reduceMotion
            ? { opacity: distance === 0 ? 1 : 0, scale: 1, y: 0, rotate: 0, filter: "blur(0px)" }
            : {
                opacity: [1, 0.55, 0.3, 0.12][distance],
                scale: 1 - distance * 0.05,
                y: distance * 14,
                rotate: distance === 0 ? 0 : distance % 2 === 0 ? -4 - distance : 5 + distance,
                filter: `blur(${distance * 2}px)`,
              };

          const isFront = distance === 0;

          return (
            <motion.div
              key={review.author + review.text.slice(0, 24)}
              className="absolute inset-x-0 top-0 origin-top"
              style={{ zIndex: VISIBLE_DEPTH - distance }}
              animate={target}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              drag={isFront ? "x" : false}
              dragSnapToOrigin
              dragElastic={0.6}
              onDragStart={() => setPaused(true)}
              onDragEnd={isFront ? handleDragEnd : undefined}
              onTap={isFront ? goNext : undefined}
            >
              <ReviewCard review={review} draggable={isFront} />
            </motion.div>
          );
        })}
      </div>

      <p className="mt-3 text-center text-xs text-ink-soft sm:hidden">
        Desliza la tarjeta para ver más reseñas
      </p>

      <div className="mt-2 flex items-center justify-center">
        {reviews.map((_, i) => (
          <button
            key={i}
            aria-label={`Ver reseña ${i + 1}`}
            onClick={() => setIndex(i)}
            className="flex h-10 w-10 shrink-0 items-center justify-center"
          >
            <span
              className={`h-1.5 rounded-full transition-all ${
                i === index ? "w-5 bg-teal" : "w-1.5 bg-ink/15"
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

function ReviewCard({
  review,
  draggable = false,
}: {
  review: StackReview;
  draggable?: boolean;
}) {
  return (
    <figure
      className={`glass-light select-none rounded-[28px] p-6 shadow-xl shadow-ink/10 ${
        draggable ? "cursor-grab active:cursor-grabbing" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal text-sm font-semibold text-cream">
            V
          </span>
          <div>
            <p className="text-sm font-semibold text-ink">{review.author}</p>
            <p className="text-xs text-ink-soft">
              {review.source}
              {review.tripType ? ` · ${review.tripType}` : ""}
            </p>
          </div>
        </div>
        <div className="flex shrink-0 gap-0.5 text-gold" aria-hidden>
          {"★".repeat(Math.round(review.rating))}
          <span className="text-ink/15">{"★".repeat(5 - Math.round(review.rating))}</span>
        </div>
      </div>

      {review.highlights && review.highlights.length > 0 && (
        <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-teal">
          {review.highlights.join(" · ")}
        </p>
      )}

      <blockquote className="mt-2 line-clamp-5 text-sm leading-relaxed text-ink-soft">
        “{review.text}”
      </blockquote>

      {review.subratings && (
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 border-t border-ink/10 pt-3 text-[11px] text-ink-soft">
          <span>Habitaciones {review.subratings.habitaciones.toFixed(1)}</span>
          <span>Servicio {review.subratings.servicio.toFixed(1)}</span>
          <span>Ubicación {review.subratings.ubicacion.toFixed(1)}</span>
        </div>
      )}
    </figure>
  );
}
