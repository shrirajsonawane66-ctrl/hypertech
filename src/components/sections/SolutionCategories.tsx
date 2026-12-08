import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getCategories } from "@/data/categories";

export function SolutionCategories() {
  const categories = getCategories();

  return (
    <section className="w-full bg-surface-container-low py-space-xl">
      <Container>
        <SectionHeader
          align="split"
          eyebrow="Our Solutions"
          title="Three Solution Categories"
          description="Focused pathways for building new SMT lines, automating through-hole insertion and organising component storage."
        />

        <div className="grid grid-cols-1 gap-space-lg md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, index) => (
            <div
              key={category.slug}
              className="group flex flex-col justify-between rounded-xl bg-surface p-space-xl shadow-sm transition-all hover:shadow-md"
            >
              <div>
                <div className="mb-space-lg flex h-12 w-12 items-center justify-center rounded-lg bg-primary-container text-on-primary transition-colors group-hover:bg-secondary">
                  <Icon name={category.icon} />
                </div>
                <span className="mb-space-xs block font-label-md font-semibold uppercase text-secondary">
                  Solution {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mb-space-sm font-headline-sm text-on-surface">
                  {category.name}
                </h3>
                <p className="mb-space-md font-body-sm text-on-surface-variant">
                  {category.summary}
                </p>
              </div>
              <Link
                href={`/solutions/${category.slug}`}
                className="inline-flex items-center gap-space-xs font-label-md font-semibold text-secondary transition-transform group-hover:translate-x-1"
              >
                Explore Solution
                <Icon name="arrow_forward" size="xs" />
              </Link>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
