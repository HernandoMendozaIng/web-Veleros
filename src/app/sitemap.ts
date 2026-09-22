import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { rooms } from "@/lib/rooms-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/habitaciones",
    "/el-hotel",
    "/galeria",
    "/ubicacion",
    "/nosotros",
    "/preguntas-frecuentes",
    "/reservar",
    "/politica-de-privacidad",
    "/terminos-y-condiciones",
  ].map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const roomRoutes = rooms.map((room) => ({
    url: `${siteConfig.url}/habitaciones/${room.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...roomRoutes];
}
