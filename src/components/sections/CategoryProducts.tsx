import { ProductGrid } from "@/components/product/ProductGrid";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import type { Category } from "@/data/categories";
import { getProductsBySlugs } from "@/data/products";

export function CategoryProducts({ category }: { category: Category }) {
  const products = getProductsBySlugs(category.relatedProductSlugs);

  if (products.length === 0) return null;

  return (
    <Section tone="surface" aria-labelledby="solution-products-title">
      <Container>
        <SectionHeader
          align="split"
          eyebrow="Related Products"
          title={`Products for ${category.shortName}`}
          description="Equipment supported within this solution category, with specifications taken from the manufacturer documentation."
          titleId="solution-products-title"
        />

        <ProductGrid products={products} />

        <div className="mt-space-xl flex justify-center">
          <Button href="/products" variant="outline" icon="arrow_forward">
            View All Products
          </Button>
        </div>
      </Container>
    </Section>
  );
}
