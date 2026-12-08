import { site } from "@/config/site";
import { getCategory } from "@/data/categories";
import type { ProductCardData } from "@/data/products";
import { absoluteUrl } from "@/lib/seo";

/**
 * JSON-LD builders. Only verified facts are emitted: no address, telephone,
 * price, rating or review data exists for this client, so none is invented.
 */

type BreadcrumbItem = {
  label: string;
  href?: string;
};

export function organizationSchema() {
  const sameAs = [site.socials.linkedin, site.socials.youtube].filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: absoluteUrl("/"),
    description: site.description,
    // TODO: add `logo` and `address` once the client supplies a brand asset
    // and a confirmed address. The current icon is an explicit placeholder.
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: site.name,
    url: absoluteUrl("/"),
    description: site.description,
    publisher: { "@type": "Organization", name: site.name },
  };
}

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      ...(item.href ? { item: absoluteUrl(item.href) } : {}),
    })),
  };
}

export function productSchema(product: ProductCardData, description: string) {
  const category = getCategory(product.categorySlug);

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${product.name} ${product.series}`,
    model: product.name,
    description,
    image: absoluteUrl(product.image.src),
    url: absoluteUrl(`/products/${product.slug}`),
    brand: { "@type": "Brand", name: product.manufacturer },
    manufacturer: { "@type": "Organization", name: "JUKI Corporation" },
    ...(category ? { category: category.name } : {}),
  };
}
