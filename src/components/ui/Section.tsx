import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionTone = "surface" | "container-low" | "primary" | "transparent";

const toneClasses: Record<SectionTone, string> = {
  surface: "bg-surface",
  "container-low": "bg-surface-container-low",
  primary: "bg-primary text-on-primary",
  transparent: "",
};

type SectionProps = {
  children: ReactNode;
  tone?: SectionTone;
  className?: string;
  id?: string;
  "aria-labelledby"?: string;
};

export function Section({
  children,
  tone = "surface",
  className,
  id,
  ...rest
}: SectionProps) {
  return (
    <section
      id={id}
      {...rest}
      className={cn("w-full py-space-xl", toneClasses[tone], className)}
    >
      {children}
    </section>
  );
}
