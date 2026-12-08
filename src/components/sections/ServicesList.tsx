import Link from "next/link";

import { Icon } from "@/components/ui/Icon";
import { expertise } from "@/data/home";

export function ServicesList() {
  return (
    <div className="grid grid-cols-1 gap-space-lg md:grid-cols-2">
      {expertise.map((item, index) => (
        <article
          key={item.anchor}
          id={item.anchor}
          className="flex scroll-mt-24 flex-col rounded-xl border border-surface-variant bg-surface-container-low p-space-xl"
        >
          <div className="mb-space-md flex items-center justify-between">
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary-container text-on-primary">
              <Icon name={item.icon} size="sm" />
            </span>
            <span className="font-label-md font-semibold text-secondary">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <h3 className="mb-space-sm font-headline-sm text-on-surface">{item.title}</h3>
          <p className="mb-space-md flex-1 font-body-sm leading-relaxed text-on-surface-variant">
            {item.description}
          </p>

          <Link
            href="/contact-us?type=technical-support"
            className="inline-flex items-center gap-space-xs self-start font-label-md font-semibold text-secondary transition-transform hover:translate-x-1"
          >
            Discuss this service
            <Icon name="arrow_forward" size="xs" />
          </Link>
        </article>
      ))}
    </div>
  );
}
