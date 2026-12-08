import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getFeaturedProducts } from "@/data/products";

export function FeaturedProducts() {
  const featured = getFeaturedProducts();

  return (
    <section className="w-full bg-surface py-space-xl">
      <Container>
        <SectionHeader
          align="split"
          eyebrow="Featured Products"
          title="JUKI JM Series"
          description="Automated insertion platforms that reduce manual handling while maintaining placement quality on through-hole and odd-form components."
        />

        <div className="grid grid-cols-1 gap-space-lg md:grid-cols-2">
          {featured.map((product) => (
            <ProductCard
              key={product.slug}
              product={product}
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          ))}
        </div>

        <div className="mt-space-xl flex justify-center">
          <Button href="/products" variant="outline" icon="arrow_forward">
            View All Products
          </Button>
        </div>
      </Container>
    </section>
  );
}
