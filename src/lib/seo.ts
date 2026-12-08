import { site } from "@/config/site";

/**
 * Absolute URL helper for canonical links, sitemaps and structured data.
 * `NEXT_PUBLIC_SITE_URL` is the single source of truth (see `site.ts`).
 */
export function absoluteUrl(path = "/"): string {
  const base = site.url.replace(/\/+$/, "");

  if (!path || path === "/") return `${base}/`;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
