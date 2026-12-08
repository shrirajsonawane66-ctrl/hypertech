import { cn } from "@/lib/utils";

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "split";
  className?: string;
  titleId?: string;
};

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "center",
  className,
  titleId,
}: SectionHeaderProps) {
  const eyebrowNode = eyebrow ? (
    <span className="mb-space-xs block font-label-md uppercase tracking-wider text-secondary">
      {eyebrow}
    </span>
  ) : null;

  if (align === "split") {
    return (
      <div
        className={cn(
          "mb-space-xl flex flex-col justify-between md:flex-row md:items-end",
          className,
        )}
      >
        <div>
          {eyebrowNode}
          <h2
            id={titleId}
            className="font-headline-lg text-3xl text-on-surface sm:text-4xl"
          >
            {title}
          </h2>
        </div>
        {description ? (
          <p className="mt-space-md max-w-md font-body-md text-on-surface-variant md:mt-0">
            {description}
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <div className={cn("mx-auto mb-space-xl max-w-2xl text-center", className)}>
      {eyebrowNode}
      <h2
        id={titleId}
        className="mb-space-md font-headline-lg text-3xl text-on-surface sm:text-4xl"
      >
        {title}
      </h2>
      {description ? (
        <p className="font-body-lg text-on-surface-variant">{description}</p>
      ) : null}
    </div>
  );
}
