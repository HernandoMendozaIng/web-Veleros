import Image from "next/image";
import { reviews as staticReviews } from "@/lib/reviews-data";
import { getGooglePlaceData } from "@/lib/google-reviews";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { ReviewsStack } from "./ReviewsStack";

export async function ReviewsSection() {
  const google = await getGooglePlaceData();

  const reviews =
    google && google.reviews.length > 0
      ? google.reviews.map((r) => ({
          author: r.author,
          rating: r.rating,
          text: r.text,
          source: "Google" as const,
        }))
      : staticReviews;

  return (
    <section className="relative overflow-hidden bg-sand py-20 sm:py-28">
      <Image
        src="/images/gallery/fondoReseña.png"
        alt=""
        fill
        aria-hidden
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-sand/55" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Huéspedes"
            title="Lo que dicen quienes ya se hospedaron"
            align="center"
          />
        </Reveal>

        {google && (
          <Reveal delay={0.05}>
            <p className="mt-4 text-center text-sm text-ink-soft">
              <span className="font-semibold text-ink">{google.rating.toFixed(1)} ★</span>{" "}
              · {google.userRatingsTotal} reseñas en Google
            </p>
          </Reveal>
        )}

        {reviews.length > 0 ? (
          <Reveal delay={0.1}>
            <ReviewsStack reviews={reviews} />
          </Reveal>
        ) : (
          <Reveal delay={0.1}>
            <div className="mx-auto mt-12 max-w-xl rounded-3xl bg-cream p-8 text-center shadow-sm shadow-ink/5 ring-1 ring-ink/5">
              <p className="text-sm leading-relaxed text-ink-soft">
                Estamos conectando nuestras reseñas reales de Google y Booking.com.
                Mientras tanto, síguenos en Instagram para ver a nuestros huéspedes
                disfrutando de Veleros.
              </p>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
