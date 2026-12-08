import { ProductCard } from "@/components/product/ProductCard";
import type { ProductCardData } from "@/data/products";

type ProductGridProps = {
  products: ProductCardData[];
  sizes?: string;
};

export function ProductGrid({
  products,
  sizes = "(min-width: 768px) 50vw, 100vw",
}: ProductGridProps) {
  return (
    <div className="grid grid-cols-1 gap-space-lg md:grid-cols-2">
      {products.map((product) => (
        <ProductCard key={product.slug} product={product} sizes={sizes} />
      ))}
    </div>
  );
}
