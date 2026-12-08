import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { EnquirySection } from "@/components/forms/EnquirySection";
import { ProductFeatures } from "@/components/product/ProductFeatures";
import { ProductFeederTable } from "@/components/product/ProductFeederTable";
import { ProductOptionsTable } from "@/components/product/ProductOptionsTable";
import { ProductSpecTable } from "@/components/product/ProductSpecTable";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { site } from "@/config/site";
import {
  getJmProductContent,
  jmFeederNotes,
  jmFeeders,
  jmOptionNotes,
  jmOptions,
  jmSpecGroups,
  jmSpecNotes,
} from "@/data/jm-specs";
import { getProductSummary, getProducts } from "@/data/products";
import { productSchema } from "@/lib/structured-data";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getProducts().map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const content = getJmProductContent(slug);
  const product = getProductSummary(slug);

  if (!content || !product) {
    return { title: "Product Not Found" };
  }

  return {
    title: content.metaTitle,
    description: content.metaDescription,
    alternates: {
      canonical: `/products/${product.slug}`,
    },
    openGraph: {
      title: content.metaTitle,
      description: content.metaDescription,
      images: [
        {
          url: product.image.src,
          alt: product.image.alt,
        },
      ],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const content = getJmProductContent(slug);
  const product = getProductSummary(slug);

  if (!content || !product) notFound();

  const otherProduct = getProducts().find((candidate) => candidate.slug !== product.slug);

  return (
    <div className="flex w-full flex-col">
      <JsonLd data={productSchema(product, content.metaDescription)} />
      <PageHero
        eyebrow={`JUKI · ${product.series}`}
        breadcrumb={[{ label: "Products", href: "/products" }, { label: product.name }]}
        title={content.title}
        description={content.tagline}
        imageSrc={product.image.src}
        primary={{ label: "Request an Enquiry", href: "#enquiry" }}
        secondary={{ label: "Compare Models", href: "/products" }}
      />

      <Section tone="surface" aria-labelledby="product-overview-title">
        <Container className="grid grid-cols-1 gap-space-xl lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-surface-variant bg-surface-container">
              <Image
                src={product.image.src}
                alt={product.image.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
            <p className="mt-space-sm font-label-sm text-on-surface-variant">
              Product image reproduced from the JUKI JM Series brochure.
            </p>
          </div>

          <div className="lg:col-span-6">
            <span className="font-label-md uppercase tracking-wider text-secondary">
              Overview
            </span>
            <h2
              id="product-overview-title"
              className="mt-space-xs font-headline-lg text-3xl text-on-surface sm:text-4xl"
            >
              {content.overviewTitle}
            </h2>

            <div className="mt-space-md space-y-space-md">
              {content.overview.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className="font-body-lg leading-relaxed text-on-surface-variant"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <dl className="mt-space-lg grid grid-cols-1 gap-space-sm sm:grid-cols-2">
              {content.keySpecs.map((spec) => (
                <div
                  key={spec.label}
                  className="rounded-lg border border-surface-variant bg-surface-container-low p-space-md"
                >
                  <dt className="font-label-sm uppercase tracking-wider text-on-surface-variant">
                    {spec.label}
                  </dt>
                  <dd className="mt-1 font-headline-sm text-on-surface">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </Section>

      <Section tone="container-low" aria-labelledby="product-features-title">
        <Container>
          <SectionHeader
            align="split"
            eyebrow="Capabilities"
            title="Engineered for Automated Insertion"
            description="Laser measurement and component detection are central to the JM Series, alongside a wide choice of feeders and options."
            titleId="product-features-title"
          />

          <ProductFeatures features={content.features} />
        </Container>
      </Section>

      <Section tone="surface" aria-labelledby="product-specs-title">
        <Container>
          <SectionHeader
            align="split"
            eyebrow="Specifications"
            title={`${product.name} Technical Specifications`}
            description="Values are reproduced from the JUKI JM Series brochure (Aug-2013 / Rev.02). Optional items carry the brochure footnotes."
            titleId="product-specs-title"
          />

          <ProductSpecTable
            groups={jmSpecGroups}
            columns={content.specColumns}
            notes={jmSpecNotes}
            title={`${product.name} specification table`}
          />
        </Container>
      </Section>

      <Section tone="container-low" aria-labelledby="product-options-title">
        <Container>
          <SectionHeader
            align="split"
            eyebrow="Options"
            title="Configuration Options"
            description="The brochure options matrix is shown in full so both JM models can be compared side by side."
            titleId="product-options-title"
          />

          <ProductOptionsTable
            rows={jmOptions}
            notes={jmOptionNotes}
            currentModel={content.optionColumn}
          />
        </Container>
      </Section>

      <Section tone="surface" aria-labelledby="product-feeders-title">
        <Container>
          <SectionHeader
            align="split"
            eyebrow="Feeder Capacity"
            title="Feeder Capacity"
            description="Maximum applicable number of the same feeder, with front and rear combined."
            titleId="product-feeders-title"
          />

          <ProductFeederTable
            rows={jmFeeders}
            notes={jmFeederNotes}
            currentModel={content.feederColumn}
          />
        </Container>
      </Section>

      {otherProduct ? (
        <Section tone="container-low" aria-labelledby="other-product-title">
          <Container>
            <div className="flex flex-col gap-space-lg rounded-xl border border-surface-variant bg-surface p-space-xl md:flex-row md:items-center md:justify-between">
              <div>
                <span className="font-label-md uppercase tracking-wider text-secondary">
                  Also in the JM Series
                </span>
                <h2
                  id="other-product-title"
                  className="mt-space-xs font-headline-lg text-2xl text-on-surface"
                >
                  {otherProduct.name}
                </h2>
                <p className="mt-space-xs max-w-xl font-body-sm leading-relaxed text-on-surface-variant">
                  {otherProduct.tagline}
                </p>
              </div>
              <div className="flex flex-wrap gap-space-md">
                <Button
                  href={`/products/${otherProduct.slug}`}
                  variant="primary"
                  icon="arrow_forward"
                >
                  View {otherProduct.name}
                </Button>
                <Button href="/products" variant="outline">
                  Compare Models
                </Button>
              </div>
            </div>
          </Container>
        </Section>
      ) : null}

      <EnquirySection
        id="enquiry"
        eyebrow={`Enquire About the ${product.name}`}
        title={`Request a ${product.name} Enquiry`}
        description={`Tell ${site.shortName} about your boards, components and production targets. We'll confirm the right ${product.name} configuration and options with you.`}
        bullets={[
          "Board size, panelisation and component mix.",
          "Through-hole, odd-form and SMD component counts.",
          `Options, feeders or line integration you are considering.`,
        ]}
        defaultEnquiryType="product-enquiry"
        product={product.slug}
        productName={`${product.name} — ${product.series}`}
      />
    </div>
  );
}
