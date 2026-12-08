import type { Metadata } from "next";

import { ProductComparisonTable } from "@/components/product/ProductComparisonTable";
import { ProductGrid } from "@/components/product/ProductGrid";
import { Container } from "@/components/ui/Container";
import { DarkCtaBand } from "@/components/ui/DarkCtaBand";
import { Icon } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { site } from "@/config/site";
import { jmComparisonRows } from "@/data/jm-specs";
import { getProducts } from "@/data/products";

export const metadata: Metadata = {
  title: "Products",
  description:
    "JUKI JM-10 and JM-20 multitask platforms for automated through-hole and odd-form insertion, with specifications reproduced from the manufacturer brochure.",
  alternates: {
    canonical: "/products",
  },
};

export default function ProductsPage() {
  const products = getProducts();

  return (
    <div className="flex w-full flex-col">
      <PageHero
        eyebrow="Product Catalogue"
        title="JUKI JM Series Multitask Platforms"
        description="Two automated insertion platforms for through-hole and odd-form components — the compact JM-10 and the larger-board JM-20."
        primary={{ label: "Discuss Your Application", href: "/discuss-project" }}
        secondary={{
          label: "Through-Hole Automation",
          href: "/solutions/through-hole-automation",
        }}
      />

      <Section tone="surface" aria-labelledby="product-catalogue-title">
        <Container>
          <SectionHeader
            align="split"
            eyebrow="Available Equipment"
            title="Two Platforms, One Series"
            description="Both models combine auto insertion, SMT and manual-insertion component handling on a single multitask platform."
            titleId="product-catalogue-title"
          />

          <ProductGrid products={products} />

          <div className="mt-space-lg flex items-start gap-space-sm rounded-xl border border-surface-variant bg-surface-container-low p-space-lg">
            <Icon name="verified" size="sm" className="mt-0.5 shrink-0 text-secondary" />
            <p className="font-body-sm leading-relaxed text-on-surface-variant">
              Detailed specifications, options and feeder capacities are published on each
              product page and reproduced from the supplied JUKI JM Series brochure
              (Aug-2013 / Rev.02). Confirm the final configuration with {site.shortName}{" "}
              before ordering.
            </p>
          </div>
        </Container>
      </Section>

      <Section tone="container-low" aria-labelledby="product-comparison-title">
        <Container>
          <SectionHeader
            align="split"
            eyebrow="Compare"
            title="JM-10 and JM-20 at a Glance"
            description="Headline differences between the compact model and the larger-board model."
            titleId="product-comparison-title"
          />

          <ProductComparisonTable rows={jmComparisonRows} />

          <div className="mt-space-lg flex items-start gap-space-sm rounded-xl border border-secondary/20 bg-secondary/5 p-space-lg">
            <Icon name="lightbulb" size="sm" className="mt-0.5 shrink-0 text-secondary" />
            <p className="font-body-sm leading-relaxed text-on-surface-variant">
              <span className="font-medium text-on-surface">Choosing between them:</span>{" "}
              the JM-10 suits smaller components and M-size boards, while the JM-20 adds
              L-size and XL-size board handling, PCBs up to 4 kg and component heights up
              to 55 mm.
            </p>
          </div>
        </Container>
      </Section>

      <DarkCtaBand
        title="Need Help Confirming the Right Model?"
        description={`Share your boards, components and production targets with ${site.shortName}. We'll help you compare the JM-10 and JM-20 and confirm the options that fit.`}
        primaryLabel="Request an Enquiry"
        primaryHref="/contact-us?type=product-enquiry"
        secondaryLabel="Through-Hole Automation"
        secondaryHref="/solutions/through-hole-automation"
      />
    </div>
  );
}
