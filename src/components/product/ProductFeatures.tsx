import { Icon } from "@/components/ui/Icon";

type ProductFeaturesProps = {
  features: { icon: string; title: string; description: string }[];
};

export function ProductFeatures({ features }: ProductFeaturesProps) {
  return (
    <div className="grid grid-cols-1 gap-space-lg md:grid-cols-2 lg:grid-cols-3">
      {features.map((feature) => (
        <div
          key={feature.title}
          className="rounded-xl border border-surface-variant bg-surface p-space-xl"
        >
          <div className="mb-space-md flex h-12 w-12 items-center justify-center rounded-lg bg-primary-container text-on-primary">
            <Icon name={feature.icon} />
          </div>
          <h3 className="mb-space-sm font-headline-sm text-on-surface">
            {feature.title}
          </h3>
          <p className="font-body-sm leading-relaxed text-on-surface-variant">
            {feature.description}
          </p>
        </div>
      ))}
    </div>
  );
}
