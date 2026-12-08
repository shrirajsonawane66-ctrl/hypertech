import type { MetadataRoute } from "next";

import { getCategories } from "@/data/categories";
import { getProducts } from "@/data/products";
import { absoluteUrl } from "@/lib/seo";

/**
 * Public routes. Legal pages are intentionally absent until the client
 * supplies reviewed policy text; drafting them here would mean inventing
 * commitments the business has not made.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), changeFrequency: "monthly", priority: 1 },
    { url: absoluteUrl("/solutions"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/products"), changeFrequency: "monthly", priority: 0.9 },
    { url: absoluteUrl("/about-us"), changeFrequency: "yearly", priority: 0.7 },
    { url: absoluteUrl("/services"), changeFrequency: "monthly", priority: 0.7 },
    {
      url: absoluteUrl("/contact-us"),
      changeFrequency: "yearly",
      priority: 0.6,
    },
    {
      url: absoluteUrl("/discuss-project"),
      changeFrequency: "yearly",
      priority: 0.6,
    },
  ];

  const solutionRoutes: MetadataRoute.Sitemap = getCategories().map((category) => ({
    url: absoluteUrl(`/solutions/${category.slug}`),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const productRoutes: MetadataRoute.Sitemap = getProducts().map((product) => ({
    url: absoluteUrl(`/products/${product.slug}`),
    changeFrequency: "monthly",
    priority: 0.8,
    images: [absoluteUrl(product.image.src)],
  }));

  return [...staticRoutes, ...solutionRoutes, ...productRoutes];
}
