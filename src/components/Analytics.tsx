import Script from "next/script";
import { siteConfig } from "@/lib/site-config";

// Se activa solo cuando NEXT_PUBLIC_GA_ID está definido (.env.local / panel
// de hosting), para no mandar tráfico a un ID de ejemplo en desarrollo.
export function Analytics() {
  const id = siteConfig.analytics.gaMeasurementId;
  if (!id) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${id}', { anonymize_ip: true });
        `}
      </Script>
    </>
  );
}
