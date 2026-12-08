import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import type { EnquiryTypeValue } from "@/config/site";

type EnquirySectionProps = {
  id?: string;
  eyebrow: string;
  title: string;
  description?: string;
  bullets?: string[];
  defaultEnquiryType?: EnquiryTypeValue;
  product?: string;
  productName?: string;
};

/**
 * Full-width enquiry band used at the end of product pages. It replaces the
 * former `#enquiry` CTA so the anchor now lands on the real form.
 */
export function EnquirySection({
  id,
  eyebrow,
  title,
  description,
  bullets = [],
  defaultEnquiryType,
  product,
  productName,
}: EnquirySectionProps) {
  return (
    <Section
      id={id}
      tone="container-low"
      className="scroll-mt-24"
      aria-labelledby={`${id ?? "enquiry"}-title`}
    >
      <Container className="grid grid-cols-1 gap-space-xl lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <span className="font-label-md uppercase tracking-wider text-secondary">
            {eyebrow}
          </span>
          <h2
            id={`${id ?? "enquiry"}-title`}
            className="mt-space-xs font-headline-lg text-3xl text-on-surface sm:text-4xl"
          >
            {title}
          </h2>
          {description ? (
            <p className="mt-space-md font-body-md leading-relaxed text-on-surface-variant">
              {description}
            </p>
          ) : null}

          {bullets.length > 0 ? (
            <ul className="mt-space-lg space-y-space-sm">
              {bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-space-sm font-body-md text-on-surface-variant"
                >
                  <Icon
                    name="check_circle"
                    size="sm"
                    className="mt-0.5 shrink-0 text-secondary"
                  />
                  {bullet}
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="lg:col-span-7">
          <EnquiryForm
            variant="product"
            defaultEnquiryType={defaultEnquiryType ?? "product-enquiry"}
            product={product}
            productName={productName}
          />
        </div>
      </Container>
    </Section>
  );
}
