import Link from "next/link";

import { Icon } from "@/components/ui/Icon";
import type { JmComparisonRow } from "@/data/jm-specs";

type ProductComparisonTableProps = {
  rows: JmComparisonRow[];
  className?: string;
};

/**
 * Cross-model comparison used on the /products index. Values are the headline
 * figures from the full specification table on each product page.
 */
export function ProductComparisonTable({ rows, className }: ProductComparisonTableProps) {
  return (
    <div className={className}>
      <p className="mb-space-sm font-body-sm text-on-surface-variant md:hidden">
        Scroll horizontally to see every column.
      </p>
      <div className="overflow-x-auto rounded-xl border border-surface-variant">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <caption className="sr-only">
            JM-10 and JM-20 headline specification comparison
          </caption>
          <thead>
            <tr className="bg-primary text-on-primary">
              <th
                scope="col"
                className="w-[34%] px-space-lg py-space-md font-label-md uppercase tracking-wider"
              >
                Specification
              </th>
              <th
                scope="col"
                className="px-space-lg py-space-md font-label-md uppercase tracking-wider"
              >
                <Link
                  href="/products/juki-jm-10"
                  className="inline-flex items-center gap-space-xs transition-colors hover:text-secondary-fixed-dim"
                >
                  JM-10
                  <Icon name="arrow_outward" size="xs" />
                </Link>
              </th>
              <th
                scope="col"
                className="px-space-lg py-space-md font-label-md uppercase tracking-wider"
              >
                <Link
                  href="/products/juki-jm-20"
                  className="inline-flex items-center gap-space-xs transition-colors hover:text-secondary-fixed-dim"
                >
                  JM-20
                  <Icon name="arrow_outward" size="xs" />
                </Link>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row.label}
                className="border-t border-surface-variant transition-colors hover:bg-surface-container-low/60"
              >
                <th
                  scope="row"
                  className="bg-surface px-space-lg py-space-md text-left font-body-md font-medium text-on-surface"
                >
                  {row.label}
                </th>
                <td className="px-space-lg py-space-md font-body-sm text-on-surface-variant">
                  {row.jm10}
                </td>
                <td className="px-space-lg py-space-md font-body-sm text-on-surface-variant">
                  {row.jm20}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
