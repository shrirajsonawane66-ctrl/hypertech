import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { whyChoose } from "@/data/home";

export function AboutWhyChoose() {
  return (
    <Section tone="container-low" aria-labelledby="about-why-title">
      <Container className="grid grid-cols-1 gap-space-xl lg:grid-cols-12">
        <div className="lg:col-span-4">
          <span className="mb-space-xs block font-label-md uppercase tracking-wider text-secondary">
            Our Advantages
          </span>
          <h2
            id="about-why-title"
            className="font-headline-lg text-3xl text-on-surface sm:text-4xl"
          >
            Why Choose Hi-Tech SMT
          </h2>
          <p className="mt-space-md font-body-lg leading-relaxed text-on-surface-variant">
            A partner focused on the practical realities of electronics manufacturing,
            from the first equipment discussion to production readiness.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-space-lg sm:grid-cols-2 lg:col-span-8">
          {whyChoose.map((item) => (
            <div key={item.title} className="border-t border-surface-variant py-space-lg">
              <div className="flex items-start gap-space-sm">
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-container text-secondary-fixed-dim">
                  <Icon name={item.icon} size="sm" />
                </span>
                <h3 className="font-headline-sm text-on-surface">{item.title}</h3>
              </div>
              <p className="mt-space-sm font-body-sm leading-relaxed text-on-surface-variant">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
