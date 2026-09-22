"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function MobileStickyCta() {
  const pathname = usePathname();
  if (pathname?.startsWith("/reservar")) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex items-stretch gap-2 border-t border-ink/10 bg-cream/95 p-3 backdrop-blur lg:hidden">
      <a
        href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/[^0-9]/g, "")}`}
        target="_blank"
        rel="noreferrer"
        aria-label="Escribir por WhatsApp"
        className="flex h-12 w-14 shrink-0 items-center justify-center rounded-full border border-ink/15 text-teal"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.87.51 3.62 1.4 5.12L2 22l5.13-1.5a9.9 9.9 0 0 0 4.91 1.3h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.8 14.02c-.24.68-1.4 1.3-1.93 1.37-.5.07-1.02.22-3.42-.72-2.9-1.15-4.75-4.14-4.9-4.34-.14-.2-1.17-1.56-1.17-2.97 0-1.42.74-2.11 1-2.4.27-.29.58-.36.78-.36.2 0 .39 0 .56.01.18.01.42-.07.66.5.24.6.83 2.07.9 2.22.07.15.12.32.02.52-.1.2-.15.32-.29.5-.15.17-.3.39-.44.52-.14.14-.3.29-.13.57.17.29.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.35 1.46.29.15.46.12.63-.07.17-.2.72-.84.92-1.13.19-.29.39-.24.65-.14.27.1 1.7.8 1.99.95.29.14.48.22.55.34.07.13.07.72-.17 1.4Z" />
        </svg>
      </a>
      <Link
        href="/reservar"
        className="flex h-12 flex-1 items-center justify-center rounded-full bg-teal text-sm font-semibold text-cream"
      >
        Reservar ahora
      </Link>
    </div>
  );
}
