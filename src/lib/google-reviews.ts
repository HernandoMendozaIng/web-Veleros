import { siteConfig } from "@/lib/site-config";

export type GoogleReview = {
  author: string;
  rating: number;
  text: string;
  relativeTime: string;
  profilePhoto?: string;
};

export type GooglePlaceData = {
  rating: number;
  userRatingsTotal: number;
  reviews: GoogleReview[];
};

// Resuelve el Place ID automáticamente por nombre + dirección (Find Place
// From Text), para no depender de que alguien lo busque a mano con la
// herramienta de Google. Se cachea 24h porque el Place ID de un negocio no
// cambia.
async function findPlaceId(apiKey: string): Promise<string | null> {
  try {
    const query = `${siteConfig.legalName}, ${siteConfig.address.full}`;
    const url = new URL(
      "https://maps.googleapis.com/maps/api/place/findplacefromtext/json"
    );
    url.searchParams.set("input", query);
    url.searchParams.set("inputtype", "textquery");
    url.searchParams.set("fields", "place_id");
    url.searchParams.set("locationbias", `point:${siteConfig.geo.latitude},${siteConfig.geo.longitude}`);
    url.searchParams.set("key", apiKey);

    const res = await fetch(url, { next: { revalidate: 86400 } });
    if (!res.ok) return null;

    const data = await res.json();
    const placeId = data?.candidates?.[0]?.place_id;
    return typeof placeId === "string" ? placeId : null;
  } catch {
    return null;
  }
}

// Trae las reseñas reales de Google Business del hotel usando la Google
// Places API (Place Details), con la propia cuenta de Google del hotel.
// Esta es la forma que Google autoriza para mostrar sus reseñas en un sitio
// de terceros — a diferencia de copiar el texto a mano, que además de violar
// derechos de autor sobre contenido de usuarios, queda desactualizado.
//
// Solo requiere GOOGLE_PLACES_API_KEY (ver .env.example). El Place ID se
// resuelve solo por nombre + dirección; si ya se conoce (por ejemplo desde
// la herramienta oficial de Google), se puede fijar en GOOGLE_PLACE_ID para
// ahorrar esa consulta extra. Sin la API key, retorna null y el sitio cae de
// vuelta al contenido estático/placeholder — nunca inventa reseñas.
export async function getGooglePlaceData(): Promise<GooglePlaceData | null> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  if (!apiKey) return null;

  try {
    const placeId = process.env.GOOGLE_PLACE_ID || (await findPlaceId(apiKey));
    if (!placeId) return null;

    const url = new URL("https://maps.googleapis.com/maps/api/place/details/json");
    url.searchParams.set("place_id", placeId);
    url.searchParams.set("fields", "rating,user_ratings_total,reviews");
    url.searchParams.set("language", "es");
    url.searchParams.set("reviews_no_translations", "true");
    url.searchParams.set("key", apiKey);

    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) return null;

    const data = await res.json();
    if (data.status !== "OK" || !data.result) return null;

    const result = data.result as {
      rating?: number;
      user_ratings_total?: number;
      reviews?: Array<{
        author_name: string;
        rating: number;
        text: string;
        relative_time_description: string;
        profile_photo_url?: string;
      }>;
    };

    return {
      rating: result.rating ?? 0,
      userRatingsTotal: result.user_ratings_total ?? 0,
      reviews: (result.reviews ?? []).map((r) => ({
        author: r.author_name,
        rating: r.rating,
        text: r.text,
        relativeTime: r.relative_time_description,
        profilePhoto: r.profile_photo_url,
      })),
    };
  } catch {
    return null;
  }
}
