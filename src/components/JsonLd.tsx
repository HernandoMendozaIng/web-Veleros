import { siteConfig } from "@/lib/site-config";
import { aggregateRating as staticAggregateRating } from "@/lib/reviews-data";
import { getGooglePlaceData } from "@/lib/google-reviews";

// Esquema local (LodgingBusiness) para que Google entienda el negocio:
// nombre, dirección, geo, teléfono y rating agregado (solo si es real).
export async function HotelJsonLd() {
  const google = await getGooglePlaceData();
  const aggregateRating =
    google && google.userRatingsTotal > 0
      ? { ratingValue: google.rating, reviewCount: google.userRatingsTotal }
      : staticAggregateRating;

  const data = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: siteConfig.legalName,
    description: siteConfig.description,
    url: siteConfig.url,
    telephone: siteConfig.contact.phones[0],
    email: siteConfig.contact.email,
    ...(siteConfig.starRating
      ? { starRating: { "@type": "Rating", ratingValue: siteConfig.starRating } }
      : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.streetAddress,
      addressLocality: siteConfig.address.addressLocality,
      addressRegion: siteConfig.address.addressRegion,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    sameAs: [siteConfig.social.instagram, siteConfig.social.facebook],
    ...(aggregateRating
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: aggregateRating.ratingValue,
            reviewCount: aggregateRating.reviewCount,
          },
        }
      : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function FaqJsonLd({ faqs }: { faqs: { question: string; answer: string }[] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
