import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";
import { Analytics } from "@/components/Analytics";
import { MobileStickyCta } from "@/components/MobileStickyCta";
import { HotelJsonLd } from "@/components/JsonLd";
import { MotionProvider } from "@/components/MotionProvider";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

// Solo para el titular del hero de inicio (clase `.font-hero`) — deliberadamente
// no sustituye a `--font-display` (Fraunces), que se usa en el resto del sitio.
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "500"],
  style: ["italic", "normal"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} · ${siteConfig.tagline}`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "hotel en Santa Marta",
    "hotel frente al mar Santa Marta",
    "hotel Pozos Colorados",
    "hotel cerca de El Rodadero",
    "Hotel Los Veleros",
  ],
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} · ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [{ url: "/images/gallery/playa.webp", width: 1200, height: 900 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} · ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: ["/images/gallery/playa.webp"],
  },
  alternates: {
    canonical: siteConfig.url,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${fraunces.variable} ${jakarta.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col pb-20 lg:pb-0">
        <HotelJsonLd />
        <MotionProvider>
          {children}
          <MobileStickyCta />
        </MotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
