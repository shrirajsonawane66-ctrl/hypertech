import Link from "next/link";

import { Icon } from "@/components/ui/Icon";
import type { Category } from "@/data/categories";

type SolutionCardProps = {
  category: Category;
  index: number;
};

export function SolutionCard({ category, index }: SolutionCardProps) {
  const productCount = category.relatedProductSlugs.length;

  return (
    <article className="grid grid-cols-1 gap-space-lg rounded-xl border border-surface-variant bg-surface-container-low p-space-xl lg:grid-cols-12 lg:gap-space-xl">
      <div className="lg:col-span-5">
        <div className="mb-space-lg flex items-center gap-space-md">
          <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary-container text-on-primary">
            <Icon name={category.icon} />
          </span>
          <span className="font-label-md font-semibold uppercase tracking-wider text-secondary">
            Solution {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <h2 className="mb-space-sm font-headline-lg text-2xl text-on-surface sm:text-3xl">
          {category.name}
        </h2>
        <p className="font-body-md leading-relaxed text-on-surface-variant">
          {category.summary}
        </p>
      </div>

      <div className="flex flex-col justify-between lg:col-span-7">
        <ul className="space-y-space-sm">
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

        <div className="mt-space-lg flex flex-wrap items-center justify-between gap-space-md border-t border-surface-variant pt-space-md">
          <span className="font-label-sm uppercase tracking-wider text-on-surface-variant">
            {productCount > 0
              ? `${productCount} product${productCount === 1 ? "" : "s"} available`
              : "Engineering consultation"}
          </span>
          <Link
            href={`/solutions/${category.slug}`}
            className="inline-flex items-center gap-space-xs font-label-md font-semibold text-secondary transition-transform hover:translate-x-1"
          >
            Explore Solution
            <Icon name="arrow_forward" size="xs" />
          </Link>
        </div>
      </div>
    </article>
  );
}
