import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getRelatedCategories } from "@/data/categories";

export function RelatedSolutions({ currentSlug }: { currentSlug: string }) {
  const related = getRelatedCategories(currentSlug);

  return (
    <Section tone="container-low" aria-labelledby="related-solutions-title">
      <Container>
        <SectionHeader
          eyebrow="Keep Exploring"
          title="Other Solution Categories"
          titleId="related-solutions-title"
        />

        <div className="grid grid-cols-1 gap-space-lg md:grid-cols-2">
          {related.map((category) => (
            <Link
              key={category.slug}
              href={`/solutions/${category.slug}`}
              className="group flex items-start gap-space-md rounded-xl border border-surface-variant bg-surface p-space-xl transition-colors hover:border-secondary"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary-container text-on-primary transition-colors group-hover:bg-secondary">
                <Icon name={category.icon} />
              </span>
              <span className="flex-1">
                <span className="block font-headline-sm text-on-surface">
                  {category.shortName}
                </span>
                <span className="mt-space-xs block font-body-sm text-on-surface-variant">
                  {category.summary}
                </span>
              </span>
              <Icon
                name="arrow_forward"
                size="sm"
                className="mt-3 shrink-0 text-secondary transition-transform group-hover:translate-x-1"
              />
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}
