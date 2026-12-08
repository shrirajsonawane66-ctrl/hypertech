import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type StatTileProps = {
  value: ReactNode;
  label: string;
  tone?: "light" | "dark";
  className?: string;
};

export function StatTile({ value, label, tone = "light", className }: StatTileProps) {
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "rounded-xl p-space-lg",
        isDark ? "bg-primary-container text-on-primary" : "bg-surface-container-low",
        className,
      )}
    >
      <span
        className={cn(
          "mb-space-xs block font-headline-lg",
          isDark ? "text-secondary-fixed-dim" : "text-primary",
        )}
      >
        {value}
      </span>
      <span
        className={cn(
          "font-body-sm",
          isDark ? "text-primary-fixed-dim" : "text-on-surface-variant",
        )}
      >
        {label}
      </span>
    </div>
  );
}
