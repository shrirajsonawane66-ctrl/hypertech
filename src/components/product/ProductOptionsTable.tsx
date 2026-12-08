import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";
import type { OptionRow, OptionStatus } from "@/data/jm-specs";

type ProductOptionsTableProps = {
  rows: OptionRow[];
  notes: string[];
  currentModel: "jm10" | "jm20";
  className?: string;
};

const statusMeta: Record<OptionStatus, { label: string; icon?: string; tone: string }> = {
  standard: {
    label: "Standard",
    icon: "check_circle",
    tone: "text-secondary",
  },
  optional: {
    label: "Optional",
    icon: "add_circle",
    tone: "text-on-surface-variant",
  },
  "not-available": {
    label: "Not applicable",
    tone: "text-on-surface-variant",
  },
};

function StatusCell({ status }: { status: OptionStatus }) {
  const meta = statusMeta[status];

  if (status === "not-available") {
    return (
      <span className="inline-flex items-center font-body-sm text-on-surface-variant">
        <span aria-hidden="true">—</span>
        <span className="sr-only">{meta.label}</span>
      </span>
    );
  }

  return (
    <span className={cn("inline-flex items-center gap-space-xs", meta.tone)}>
      <Icon name={meta.icon ?? "check_circle"} size="sm" />
      <span className="font-body-sm">{meta.label}</span>
    </span>
  );
}

/**
 * The brochure options matrix. The current model's column is marked so the
 * page can show the full matrix without hiding what the other platform offers.
 */
export function ProductOptionsTable({
  rows,
  notes,
  currentModel,
  className,
}: ProductOptionsTableProps) {
  return (
    <div className={cn("w-full", className)}>
      <p className="mb-space-sm font-body-sm text-on-surface-variant md:hidden">
        Scroll horizontally to see every column.
      </p>
      <div
        role="region"
        aria-label="Available options for the JM-10 and JM-20. Scroll horizontally to see every column."
        tabIndex={0}
        className="overflow-x-auto rounded-xl border border-surface-variant"
      >
        <table className="w-full min-w-[640px] border-collapse text-left">
          <caption className="sr-only">Available options for the JM-10 and JM-20</caption>
          <thead>
            <tr className="bg-primary text-on-primary">
              <th
                scope="col"
                className="w-1/2 px-space-lg py-space-md font-label-md uppercase tracking-wider"
              >
                Option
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
                <td className="relative px-space-lg py-space-md">
                  <StatusCell status={row.jm10} />
                </td>
                <td className="relative px-space-lg py-space-md">
                  <StatusCell status={row.jm20} />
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
