import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { expertise } from "@/data/home";

export function ExpertiseGrid() {
  return (
    <section className="w-full bg-surface-container-low py-space-xl">
      <Container>
        <SectionHeader
          eyebrow="Core Competencies"
          title="Our Areas of Expertise"
          description="Comprehensive industrial capabilities tailored for modern electronics assembly and high-yield PCBA facilities."
        />

        <div className="grid grid-cols-1 gap-space-lg md:grid-cols-2 lg:grid-cols-4">
          {expertise.map((item) => (
            <div
              key={item.title}
              className="group flex flex-col justify-between rounded-xl bg-surface p-space-xl shadow-sm transition-all hover:shadow-md"
            >
              <div>
                <div className="mb-space-lg flex h-12 w-12 items-center justify-center rounded-lg bg-primary-container text-on-primary transition-colors group-hover:bg-secondary">
                  <Icon name={item.icon} />
                </div>
                <h3 className="mb-space-sm font-headline-sm text-on-surface">
                  {item.title}
                </h3>
                <p className="mb-space-lg font-body-sm text-on-surface-variant">
                  {item.description}
                </p>
              </div>
              <Link
                href={`/services#${item.anchor}`}
                className="inline-flex items-center gap-space-xs font-label-md font-semibold text-secondary transition-transform group-hover:translate-x-1"
              >
                Read More
                <Icon name="arrow_forward" size="xs" />
              </Link>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
