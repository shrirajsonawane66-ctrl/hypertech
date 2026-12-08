import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CategoryProducts } from "@/components/sections/CategoryProducts";
import { RelatedSolutions } from "@/components/sections/RelatedSolutions";
import { Container } from "@/components/ui/Container";
import { DarkCtaBand } from "@/components/ui/DarkCtaBand";
import { Icon } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { site } from "@/config/site";
import { getCategories, getCategory } from "@/data/categories";

type SolutionPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getCategories().map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: SolutionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);

  if (!category) {
    return { title: "Solution Not Found" };
  }

  return {
    title: category.seo.title,
    description: category.seo.description,
    alternates: {
      canonical: `/solutions/${category.slug}`,
    },
  };
}

export default async function SolutionPage({ params }: SolutionPageProps) {
  const { slug } = await params;
  const category = getCategory(slug);

  if (!category) notFound();

  const paragraphs = category.intro
    .split("\n\n")
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
  const [lead, ...rest] = paragraphs;
  const hasProducts = category.relatedProductSlugs.length > 0;
  const productCount = category.relatedProductSlugs.length;

  return (
    <div className="flex w-full flex-col">
      <PageHero
        eyebrow={`Solution ${String(category.order).padStart(2, "0")}`}
        breadcrumb={[
          { label: "Solutions", href: "/solutions" },
          { label: category.shortName },
        ]}
        title={category.name}
        description={lead}
        primary={{
          label: "Discuss This Solution",
          href: category.enquiryHref,
        }}
        secondary={
          hasProducts
            ? { label: "View JM Products", href: "/products" }
            : { label: "All Solutions", href: "/solutions" }
        }
      />

      <Section tone="surface" aria-labelledby="solution-overview-title">
        <Container className="grid grid-cols-1 gap-space-xl lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="font-label-md uppercase tracking-wider text-secondary">
              Solution Overview
            </span>
            <h2
              id="solution-overview-title"
              className="mt-space-xs font-headline-lg text-3xl text-on-surface sm:text-4xl"
            >
              {category.overviewTitle}
            </h2>
            <div className="mt-space-md space-y-space-md">
              {rest.map((paragraph) => (
                <p
                  key={paragraph.slice(0, 24)}
                  className="font-body-lg leading-relaxed text-on-surface-variant"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="rounded-xl border border-surface-variant bg-surface-container-low p-space-xl">
              <div className="flex items-center gap-space-sm border-b border-surface-variant pb-space-md">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-container text-on-primary">
                  <Icon name={category.icon} size="sm" />
                </span>
                <span className="font-headline-sm text-on-surface">
                  Solution at a glance
                </span>
              </div>

              <ul className="mt-space-md space-y-space-sm">
                {category.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-space-sm font-body-sm text-on-surface-variant"
                  >
                    <Icon
                      name="check_circle"
                      size="sm"
                      className="mt-0.5 shrink-0 text-secondary"
                    />
                    {highlight}
                  </li>
                ))}
              </ul>

              {hasProducts ? (
                <div className="mt-space-lg border-t border-surface-variant pt-space-md">
                  <span className="font-label-sm uppercase tracking-wider text-on-surface-variant">
                    Related products
                  </span>
                  <p className="mt-space-xs font-body-sm text-on-surface-variant">
                    {productCount} JUKI JM Series platforms
                  </p>
                </div>
              ) : null}
            </div>
          </aside>
        </Container>
      </Section>

      <Section tone="container-low" aria-labelledby="solution-problems-title">
        <Container>
          <SectionHeader
            align="split"
            eyebrow="What It Solves"
            title="Production Problems This Addresses"
            description="Typical issues manufacturers bring to us before specifying this solution."
            titleId="solution-problems-title"
          />

          <div className="grid grid-cols-1 gap-space-lg md:grid-cols-2">
            {category.problemsSolved.map((problem, index) => (
              <div
                key={problem}
                className="flex items-start gap-space-md rounded-xl bg-surface p-space-lg shadow-sm"
              >
                <span aria-hidden="true" className="font-headline-lg text-secondary/40">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <p className="font-body-md leading-relaxed text-on-surface-variant">
                  {problem}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <CategoryProducts category={category} />
      <RelatedSolutions currentSlug={category.slug} />

      <DarkCtaBand
        title={`Ready to Discuss ${category.shortName}?`}
        description={`Talk to ${site.shortName} about your boards, components and production targets. We'll help confirm the right configuration before you commit.`}
        primaryLabel="Request a Consultation"
        primaryHref={category.enquiryHref}
        secondaryLabel="Contact Us"
        secondaryHref="/contact-us"
      />
    </div>
  );
}
