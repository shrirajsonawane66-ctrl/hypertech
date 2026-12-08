import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { EnquiryFormSkeleton } from "@/components/forms/EnquiryForm";
import { PrefilledEnquiryForm } from "@/components/forms/PrefilledEnquiryForm";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Hi-Tech SMT Systems about SMT line planning, through-hole automation, component storage, equipment enquiries or technical support.",
  alternates: {
    canonical: "/contact-us",
  },
};

const beforeYouWrite = [
  "The application or product you are manufacturing.",
  "Board dimensions, panelisation and component mix.",
  "SMT, through-hole and odd-form component counts.",
  "Target output, floor space and any constraints.",
  "Your current equipment, if you are expanding or upgrading.",
];

const handledSteps = [
  {
    icon: "mark_email_unread",
    title: "We review the details",
    description:
      "Your enquiry is read against the application, equipment and support question you describe.",
  },
  {
    icon: "forum",
    title: "We clarify the scope",
    description:
      "If something is missing, we follow up with the specific questions needed to understand the requirement.",
  },
  {
    icon: "engineering",
    title: "We recommend a direction",
    description:
      "You receive a considered next step — a configuration, a solution pathway or a technical discussion.",
  },
];

function ContactChannels() {
  const { email, phone, whatsapp, addressLines, hours, mapUrl } = site.contact;
  const hasAnyContact =
    Boolean(email) ||
    Boolean(phone) ||
    Boolean(whatsapp) ||
    addressLines.length > 0 ||
    Boolean(hours);

  if (!hasAnyContact) return null;

  return (
    <div className="rounded-xl border border-surface-variant bg-surface-container-lowest p-space-lg">
      <h3 className="mb-space-md font-headline-sm text-on-surface">Direct Contact</h3>
      <ul className="space-y-space-sm font-body-md text-on-surface-variant">
        {email ? (
          <li className="flex items-start gap-space-sm">
            <Icon name="mail" size="sm" className="mt-0.5 text-secondary" />
            <a
              href={`mailto:${email}`}
              className="break-all transition-colors hover:text-secondary"
            >
              {email}
            </a>
          </li>
        ) : null}
        {phone ? (
          <li className="flex items-start gap-space-sm">
            <Icon name="call" size="sm" className="mt-0.5 text-secondary" />
            <a
              href={`tel:${phone.replace(/[^\d+]/g, "")}`}
              className="transition-colors hover:text-secondary"
            >
              {phone}
            </a>
          </li>
        ) : null}
        {whatsapp ? (
          <li className="flex items-start gap-space-sm">
            <Icon name="chat" size="sm" className="mt-0.5 text-secondary" />
            <a
              href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`}
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-secondary"
            >
              WhatsApp
            </a>
          </li>
        ) : null}
        {addressLines.length > 0 ? (
          <li className="flex items-start gap-space-sm">
            <Icon name="location_on" size="sm" className="mt-0.5 text-secondary" />
            <address className="not-italic">
              {addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              {mapUrl ? (
                <a
                  href={mapUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-flex items-center gap-1 text-secondary transition-colors hover:text-secondary/80"
                >
                  View map
                  <Icon name="arrow_outward" size="xs" />
                </a>
              ) : null}
            </address>
          </li>
        ) : null}
        {hours ? (
          <li className="flex items-start gap-space-sm">
            <Icon name="schedule" size="sm" className="mt-0.5 text-secondary" />
            <span>{hours}</span>
          </li>
        ) : null}
      </ul>
    </div>
  );
}

export default function ContactPage() {
  return (
    <div className="flex w-full flex-col">
      <PageHero
        eyebrow="Contact Us"
        title="Talk to the Team About Your SMT Requirements"
        description="Share your application, equipment question or support requirement. The details you provide help us prepare a relevant response."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
        primary={{ label: "Start an Enquiry", href: "#enquiry-form" }}
        secondary={{ label: "Send a Project Brief", href: "/discuss-project" }}
      />

      <Section
        id="enquiry-form"
        tone="container-low"
        className="scroll-mt-24"
        aria-labelledby="contact-form-title"
      >
        <Container>
          <SectionHeader
            align="split"
            eyebrow="Send an Enquiry"
            title="Tell Us About Your Requirement"
            description="Fields marked with an asterisk are required. Everything else helps us understand the context."
            titleId="contact-form-title"
          />

          <div className="grid grid-cols-1 gap-space-xl lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <Suspense fallback={<EnquiryFormSkeleton />}>
                <PrefilledEnquiryForm variant="contact" />
              </Suspense>
            </div>

            <aside className="space-y-space-lg lg:col-span-5">
              <div className="rounded-xl border border-surface-variant bg-surface-container-lowest p-space-lg">
                <h3 className="mb-space-md font-headline-sm text-on-surface">
                  Before You Write
                </h3>
                <ul className="space-y-space-sm">
                  {beforeYouWrite.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-space-sm font-body-sm leading-relaxed text-on-surface-variant"
                    >
                      <Icon
                        name="check"
                        size="sm"
                        className="mt-0.5 shrink-0 text-secondary"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-secondary/20 bg-secondary/5 p-space-lg">
                <h3 className="mb-space-xs font-headline-sm text-on-surface">
                  Planning Something Larger?
                </h3>
                <p className="font-body-sm leading-relaxed text-on-surface-variant">
                  Use the project brief form for a new line, an expansion or a technology
                  upgrade. You can share board data, output targets and your timeline in
                  one place.
                </p>
                <Button
                  href="/discuss-project"
                  variant="primarySmall"
                  className="mt-space-md"
                  icon="arrow_forward"
                >
                  Send a Project Brief
                </Button>
              </div>

              <ContactChannels />
            </aside>
          </div>
        </Container>
      </Section>

      <Section tone="surface" aria-labelledby="contact-process-title">
        <Container>
          <SectionHeader
            align="split"
            eyebrow="What Happens Next"
            title="How Your Enquiry Is Handled"
            description="A straightforward review, followed by the questions needed to move the requirement forward."
            titleId="contact-process-title"
          />

          <div className="grid grid-cols-1 gap-space-lg md:grid-cols-3">
            {handledSteps.map((step) => (
              <div
                key={step.title}
                className="rounded-xl border border-surface-variant bg-surface-container-low p-space-lg"
              >
                <div className="mb-space-md flex h-12 w-12 items-center justify-center rounded-lg bg-primary-container text-secondary-fixed-dim">
                  <Icon name={step.icon} />
                </div>
                <h3 className="mb-space-xs font-headline-sm text-on-surface">
                  {step.title}
                </h3>
                <p className="font-body-sm leading-relaxed text-on-surface-variant">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-space-lg flex flex-col gap-space-md rounded-xl border border-surface-variant bg-surface-container-low p-space-lg md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-space-sm">
              <Icon
                name="verified"
                size="sm"
                className="mt-0.5 shrink-0 text-secondary"
              />
              <p className="font-body-sm leading-relaxed text-on-surface-variant">
                {site.shortName} works with an association with {site.juki.manufacturer}{" "}
                Corporation, {site.juki.origin}, across SMT line planning, through-hole
                automation and component storage projects.{" "}
                <Link
                  href="/about-us"
                  className="font-medium text-secondary underline-offset-2 hover:underline"
                >
                  Learn about our approach
                </Link>
                .
              </p>
            </div>
            <Button
              href="/products"
              variant="outline"
              icon="arrow_forward"
              className="shrink-0"
            >
              Browse Products
            </Button>
          </div>
        </Container>
      </Section>
    </div>
  );
}
