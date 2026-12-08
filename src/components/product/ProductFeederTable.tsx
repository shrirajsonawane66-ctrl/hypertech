import { cn } from "@/lib/utils";
import type { FeederRow } from "@/data/jm-specs";

type ProductFeederTableProps = {
  rows: FeederRow[];
  notes: string[];
  currentModel: "jm10" | "jm20";
  className?: string;
};

/**
 * Feeder capacity table. Counts are the maximum applicable number of the same
 * feeder, front and rear combined, as printed in the JM Series brochure.
 */
export function ProductFeederTable({
  rows,
  notes,
  currentModel,
  className,
}: ProductFeederTableProps) {
  return (
    <div className={cn("w-full", className)}>
      <p className="mb-space-sm font-body-sm text-on-surface-variant md:hidden">
        Scroll horizontally to see every column.
      </p>
      <div
        role="region"
        aria-label="Maximum feeder capacity for the JM-10 and JM-20. Scroll horizontally to see every column."
        tabIndex={0}
        className="overflow-x-auto rounded-xl border border-surface-variant"
      >
        <table className="w-full min-w-[560px] border-collapse text-left">
          <caption className="sr-only">
            Maximum feeder capacity for the JM-10 and JM-20
          </caption>
          <thead>
            <tr className="bg-primary text-on-primary">
              <th
                scope="col"
                className="w-1/2 px-space-lg py-space-md font-label-md uppercase tracking-wider"
              >
                Feeder type
              </th>
              <th
                scope="col"
                className="px-space-lg py-space-md font-label-md uppercase tracking-wider"
              >
                <span className="block">JM-10</span>
                {currentModel === "jm10" ? (
                  <span className="mt-1 block font-label-sm font-normal normal-case tracking-normal text-secondary-fixed-dim">
                    This model
                  </span>
                ) : null}
              </th>
              <th
                scope="col"
                className="px-space-lg py-space-md font-label-md uppercase tracking-wider"
              >
                <span className="block">JM-20</span>
                {currentModel === "jm20" ? (
                  <span className="mt-1 block font-label-sm font-normal normal-case tracking-normal text-secondary-fixed-dim">
                    This model
                  </span>
                ) : null}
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
                  className="px-space-lg py-space-md text-left font-body-md font-medium text-on-surface"
                >
                  {row.label}
                </th>
                <td className="px-space-lg py-space-md font-body-sm tabular-nums text-on-surface-variant">
                  {row.jm10}
                </td>
                <td className="px-space-lg py-space-md font-body-sm tabular-nums text-on-surface-variant">
                  {row.jm20}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {notes.length > 0 ? (
        <ul className="mt-space-md space-y-space-xs">
          {notes.map((note) => (
            <li
              key={note}
              className="font-body-sm leading-relaxed text-on-surface-variant"
            >
              {note}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
