import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { getCategory } from "@/data/categories";
import type { ProductCardData } from "@/data/products";

type ProductCardProps = {
  product: ProductCardData;
  sizes?: string;
};

export function ProductCard({
  product,
  sizes = "(min-width: 768px) 50vw, 100vw",
}: ProductCardProps) {
  const category = getCategory(product.categorySlug);

  return (
    <article className="flex flex-col overflow-hidden rounded-xl bg-surface-container shadow-sm transition-shadow hover:shadow-md">
      <div className="relative h-56 bg-surface-container-high">
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          sizes={sizes}
          className="object-cover"
        />
        {category ? (
          <span className="absolute right-space-md top-space-md rounded-md bg-primary px-space-sm py-1 font-label-sm text-on-primary">
            {category.shortName}
          </span>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-space-lg">
        <span className="font-label-sm uppercase tracking-wider text-secondary">
          {product.manufacturer} {product.series}
        </span>
        <h3 className="mt-space-xs font-headline-md text-on-surface">{product.name}</h3>
        <p className="mt-space-sm line-clamp-2 font-body-sm text-on-surface-variant">
          {product.summary}
        </p>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-space-sm border-t border-surface-variant pt-space-md">
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex items-center gap-space-xs font-label-md font-semibold text-secondary transition-transform hover:translate-x-1"
          >
            View Details
            <Icon name="arrow_forward" size="xs" />
          </Link>
          <Button href={`/products/${product.slug}#enquiry`} variant="primarySmall">
            Request Enquiry
          </Button>
        </div>
      </div>
    </article>
  );
}
