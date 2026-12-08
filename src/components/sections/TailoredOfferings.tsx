import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { offerings } from "@/data/home";
import { cn } from "@/lib/utils";

export function TailoredOfferings() {
  return (
    <section className="w-full bg-surface-container-low py-space-xl">
      <Container>
        <SectionHeader
          align="split"
          eyebrow="Tailored Offerings"
          title="Complete Solutions for Your Manufacturing Needs"
          description="Scalable pathways designed to elevate your production output, whether building a brand new facility or modernizing legacy hardware."
        />

        <div className="grid grid-cols-1 gap-space-lg lg:grid-cols-3">
          {offerings.map((offering, index) => (
            <div
              key={offering.index}
              className={cn(
                "flex flex-col justify-between rounded-xl bg-surface p-space-xl shadow-sm",
                index === offerings.length - 1 && "lg:col-span-2",
              )}
            >
              <div>
                <span className="mb-space-xs block font-label-md font-semibold uppercase text-secondary">
                  Solution {offering.index}
                </span>
                <h3 className="mb-space-md font-headline-md text-on-surface">
                  {offering.title}
                </h3>
                <p className="mb-space-lg font-body-sm text-on-surface-variant">
                  {offering.description}
                </p>
              </div>
              <Link
                href={offering.href}
                className="inline-flex items-center gap-space-xs self-start rounded-lg bg-primary px-space-lg py-space-sm font-label-md text-on-primary transition-colors hover:bg-secondary"
              >
                Learn More
                <Icon name="arrow_forward" size="xs" />
              </Link>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
