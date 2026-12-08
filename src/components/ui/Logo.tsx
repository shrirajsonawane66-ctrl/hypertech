import Link from "next/link";

import { Icon } from "@/components/ui/Icon";
import { site } from "@/config/site";
import { cn } from "@/lib/utils";

type LogoProps = {
  variant?: "header" | "footer";
  className?: string;
};

export function Logo({ variant = "header", className }: LogoProps) {
  const isHeader = variant === "header";

  return (
    <Link
      href="/"
      className={cn("flex items-center gap-space-sm", className)}
      aria-label={`${site.name} — home`}
    >
      <span
        className={cn(
          "flex items-center justify-center rounded-lg bg-primary",
          isHeader ? "h-10 w-10" : "h-8 w-8",
        )}
      >
        <Icon name="memory" size={isHeader ? "md" : "sm"} className="text-on-primary" />
      </span>
      <span
        className={cn(
          "tracking-tight text-primary",
          isHeader ? "font-headline-md" : "font-headline-sm",
        )}
      >
        {site.shortName}
      </span>
    </Link>
  );
}
