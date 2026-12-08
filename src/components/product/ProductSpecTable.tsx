import { cn } from "@/lib/utils";
import type { SpecColumnId, SpecGroup, SpecRow } from "@/data/jm-specs";

type SpecColumn = {
  id: SpecColumnId;
  label: string;
  sublabel?: string;
};

type ProductSpecTableProps = {
  groups: SpecGroup[];
  columns: SpecColumn[];
  notes: string[];
  title: string;
  className?: string;
};

const cellClass =
  "px-space-lg py-space-md align-top font-body-sm leading-relaxed text-on-surface-variant";

function SpecValues({ row, columns }: { row: SpecRow; columns: SpecColumn[] }) {
  const isJm20 = columns.every((column) => column.id !== "jm10");

  if (!isJm20) {
    return <td className={cellClass}>{row.jm10}</td>;
  }

  if (row.jm20Merged) {
    return (
      <td className={cellClass} colSpan={2}>
        {row.jm20Merged}
      </td>
    );
  }

  return (
    <>
      <td className={cellClass}>{row.jm20L ?? "—"}</td>
      <td className={cellClass}>{row.jm20XL ?? "—"}</td>
    </>
  );
}

/**
 * Renders the brochure specification table grouped by topic. JM-10 uses a
 * single value column; JM-20 uses L-size and XL-size board columns, with
 * shared values spanning both.
 */
export function ProductSpecTable({
  groups,
  columns,
  notes,
  title,
  className,
}: ProductSpecTableProps) {
  return (
    <div className={cn("w-full", className)}>
      <p className="mb-space-sm font-body-sm text-on-surface-variant md:hidden">
        Scroll horizontally to see every column.
      </p>
      <div
        role="region"
        aria-label={`${title}. Scroll horizontally to see every column.`}
        tabIndex={0}
        className="overflow-x-auto rounded-xl border border-surface-variant"
      >
        <table className="w-full min-w-[720px] border-collapse text-left">
          <caption className="sr-only">{title}</caption>
          <thead>
            <tr className="bg-primary text-on-primary">
              <th
                scope="col"
                className="w-[38%] px-space-lg py-space-md font-label-md uppercase tracking-wider"
              >
                Specification
              </th>
              {columns.map((column) => (
                <th
                  key={column.id}
                  scope="col"
                  className="px-space-lg py-space-md font-label-md uppercase tracking-wider"
                >
                  <span className="block">{column.label}</span>
                  {column.sublabel ? (
                    <span className="mt-1 block font-label-sm font-normal normal-case tracking-normal text-secondary-fixed-dim">
                      {column.sublabel}
                    </span>
                  ) : null}
                </th>
              ))}
            </tr>
          </thead>
          {groups.map((group) => (
            <tbody key={group.title}>
              <tr>
                <th
                  scope="rowgroup"
                  colSpan={columns.length + 1}
                  className="border-t border-surface-variant bg-surface-container-low px-space-lg py-space-sm text-left font-label-md uppercase tracking-wider text-secondary"
                >
                  {group.title}
                  {group.caption ? (
                    <span className="ml-space-sm font-body-sm font-normal normal-case tracking-normal text-on-surface-variant">
                      {group.caption}
                    </span>
                  ) : null}
                </th>
              </tr>
              {group.rows.map((row) => (
                <tr
                  key={row.label}
                  className="border-t border-surface-variant transition-colors hover:bg-surface-container-low/60"
                >
                  <th
                    scope="row"
                    className="bg-surface px-space-lg py-space-md align-top font-body-md font-medium text-on-surface"
                  >
                    {row.label}
                  </th>
                  <SpecValues row={row} columns={columns} />
                </tr>
              ))}
            </tbody>
          ))}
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
