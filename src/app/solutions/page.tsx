import type { Metadata } from "next";

import { SolutionCard } from "@/components/solutions/SolutionCard";
import { Container } from "@/components/ui/Container";
import { DarkCtaBand } from "@/components/ui/DarkCtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { site } from "@/config/site";
import { getCategories } from "@/data/categories";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "SMT line solutions, through-hole automation and smart component storage from Hi-Tech SMT Systems.",
  alternates: {
    canonical: "/solutions",
  },
};

export default function SolutionsPage() {
  const categories = getCategories();

  return (
    <div className="flex w-full flex-col">
      <PageHero
        eyebrow="Our Solutions"
        title="Three Focused Pathways for Electronics Manufacturing"
        description="SMT line planning, through-hole automation and component storage — specified around your products, volumes and facility."
        primary={{ label: "Discuss Your Project", href: "/discuss-project" }}
        secondary={{ label: "View Products", href: "/products" }}
      />

      <Section tone="surface" aria-labelledby="solution-list-title">
        <Container>
          <SectionHeader
            align="split"
            eyebrow="Solution Categories"
            title="Choose Your Starting Point"
            description="Each category is supported by the same engineering team, from first requirements through production readiness."
            titleId="solution-list-title"
          />

          <div className="space-y-space-lg">
            {categories.map((category, index) => (
              <SolutionCard key={category.slug} category={category} index={index} />
            ))}
          </div>
        </Container>
      </Section>

      <DarkCtaBand
        title="Not Sure Which Solution Fits?"
        description={`Share your products, volumes and facility plans with ${site.shortName}, and we'll help you identify the right starting point.`}
        primaryLabel="Discuss Your Project"
        primaryHref="/discuss-project"
        secondaryLabel="Contact Us"
        secondaryHref="/contact-us"
      />
    </div>
  );
}
