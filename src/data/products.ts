export type ProductCardData = {
  slug: string;
  name: string;
  manufacturer: string;
  series: string;
  categorySlug: string;
  tagline: string;
  summary: string;
  image: {
    src: string;
    alt: string;
  };
  featured?: boolean;
};

/**
 * Catalogue summaries. Detailed specifications for the JM series live in the
 * dedicated product data files added in Phase 6; everything here is sourced
 * from the supplied JUKI JM brochure.
 */
export const products: ProductCardData[] = [
  {
    slug: "juki-jm-10",
    name: "JM-10",
    manufacturer: "JUKI",
    series: "JM Series",
    categorySlug: "through-hole-automation",
    tagline: "Compact model for applications with smaller components.",
    summary:
      "A compact multitask platform for automating manual insertion of smaller through-hole and odd-form components, with laser lead detection and integrated component checks.",
    image: {
      src: "/products/juki-jm-10.webp",
      alt: "JUKI JM-10 compact automated insertion machine from the JM Series brochure",
    },
    featured: true,
  },
  {
    slug: "juki-jm-20",
    name: "JM-20",
    manufacturer: "JUKI",
    series: "JM Series",
    categorySlug: "through-hole-automation",
    tagline: "Advanced model for larger/heavier components and larger boards.",
    summary:
      "An advanced multitask platform for larger and heavier through-hole components and larger boards, combining auto insertion, SMT and manual-insertion handling.",
    image: {
      src: "/products/juki-jm-20.webp",
      alt: "JUKI JM-20 advanced automated insertion machine from the JM Series brochure",
    },
    featured: true,
  },
];

export function getProducts(): ProductCardData[] {
  return products;
}

export function getFeaturedProducts(): ProductCardData[] {
  return products.filter((product) => product.featured);
}

export function getProductSummary(slug: string): ProductCardData | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductsByCategory(categorySlug: string): ProductCardData[] {
  return products.filter((product) => product.categorySlug === categorySlug);
}

export function getProductsBySlugs(slugs: string[]): ProductCardData[] {
  return slugs
    .map((slug) => getProductSummary(slug))
    .filter((product): product is ProductCardData => Boolean(product));
}
