import Link from "next/link";
import clsx from "clsx";
import { siteConfig } from "@/lib/site-config";

export type Crumb = { label: string; href: string };

export function Breadcrumbs({ items, light = false }: { items: Crumb[]; light?: boolean }) {
  const trail = [{ label: "Inicio", href: "/" }, ...items];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: `${siteConfig.url}${item.href}`,
    })),
  };

  return (
    <nav aria-label="Breadcrumb" className="mx-auto max-w-7xl px-5 pt-6 sm:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ol
        className={clsx(
          "flex flex-wrap items-center gap-1 text-xs",
          light ? "text-cream/70" : "text-ink-soft"
        )}
      >
        {trail.map((item, index) => (
          <li key={item.href} className="flex items-center gap-1">
            {index > 0 && <span aria-hidden>/</span>}
            {index === trail.length - 1 ? (
              <span className={clsx("font-medium", light ? "text-cream" : "text-ink")}>
                {item.label}
              </span>
            ) : (
              <Link
                href={item.href}
                className={clsx(
                  "inline-block -my-2 py-2",
                  light ? "hover:text-cream" : "hover:text-teal"
                )}
              >
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
