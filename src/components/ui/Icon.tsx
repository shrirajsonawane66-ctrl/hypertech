import { cn } from "@/lib/utils";

type IconSize = "xs" | "sm" | "md" | "lg" | "xl";

const sizeClasses: Record<IconSize, string> = {
  xs: "text-[16px]",
  sm: "text-[18px]",
  md: "text-[24px]",
  lg: "text-[32px]",
  xl: "text-[40px]",
};

type IconProps = {
  name: string;
  size?: IconSize;
  className?: string;
  /**
   * Icons are decorative by default. Pass a label only when the icon carries
   * meaning on its own.
   */
  label?: string;
};

export function Icon({ name, size = "md", className, label }: IconProps) {
  return (
    <span
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? "img" : undefined}
      className={cn("material-symbols-outlined", sizeClasses[size], className)}
    >
      {name}
    </span>
  );
}
