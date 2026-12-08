import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";

type DarkCtaBandProps = {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
  icon?: string;
  id?: string;
};

export function DarkCtaBand({
  title = "Planning Your Next SMT Manufacturing Project?",
  description = "Connect with our senior SMT engineers today to discuss your plant requirements, equipment specifications, and custom automation goals.",
  primaryLabel = "Request a Consultation",
  primaryHref = "/discuss-project",
  secondaryLabel = "Speak With An Expert",
  secondaryHref = "/contact-us",
  icon = "engineering",
  id,
}: DarkCtaBandProps) {
  return (
    <section id={id} className="w-full bg-primary py-space-xl text-on-primary">
      <Container className="flex flex-col items-center text-center">
        <div className="mb-space-lg flex h-16 w-16 items-center justify-center rounded-full border border-secondary/30 bg-primary-container">
          <Icon name={icon} size="lg" className="text-secondary-fixed-dim" />
        </div>
        <h2 className="mb-space-md max-w-2xl font-headline-xl text-3xl sm:text-4xl">
          {title}
        </h2>
        <p className="mb-space-xl max-w-xl font-body-lg text-primary-fixed-dim">
          {description}
        </p>
        <div className="flex flex-wrap justify-center gap-space-md">
          <Button href={primaryHref} variant="onDarkPrimary" icon="arrow_forward">
            {primaryLabel}
          </Button>
          <Button href={secondaryHref} variant="onDarkSecondary">
            {secondaryLabel}
          </Button>
        </div>
      </Container>
    </section>
  );
}
