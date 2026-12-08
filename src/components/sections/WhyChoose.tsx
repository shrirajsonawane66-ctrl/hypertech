import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { whyChoose } from "@/data/home";

export function WhyChoose() {
  return (
    <section className="w-full bg-surface py-space-xl">
      <Container>
        <SectionHeader
          eyebrow="Competitive Advantage"
          title="Experience, Expertise & Manufacturing Excellence"
          description="Why electronics manufacturers work with Hi-Tech SMT Systems for SMT and PCBA production."
        />

        <div className="grid grid-cols-1 gap-space-xl md:grid-cols-3">
          {whyChoose.map((item) => (
            <div
              key={item.title}
              className="flex flex-col items-start rounded-xl bg-surface-container-low p-space-xl"
            >
              <div className="mb-space-lg flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-on-primary">
                <Icon name={item.icon} />
              </div>
              <h3 className="mb-space-sm font-headline-sm text-on-surface">
                {item.title}
              </h3>
              <p className="font-body-sm leading-relaxed text-on-surface-variant">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
