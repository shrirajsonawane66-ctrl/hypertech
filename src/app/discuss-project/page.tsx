import type { Metadata } from "next";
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
  title: "Discuss Your Project",
  description:
    "Send Hi-Tech SMT Systems a project brief for a new SMT line, a line expansion or a manufacturing technology upgrade.",
  alternates: {
    canonical: "/discuss-project",
  },
};

const coverage = [
  "Line concept, capacity and balancing.",
  "Equipment selection and configuration.",
  "Board handling, feeders and through-hole automation.",
  "Facility, utilities and implementation sequencing.",
];

const usefulInputs = [
  "Product and board mix, including panel size.",
  "SMT, through-hole and odd-form component counts.",
  "Target output per shift or per month.",
  "Timeline and budget stage, if known.",
  "Existing equipment and floor space.",
];

const projectSteps = [
  {
    number: "01",
    title: "Review the brief",
    description: "We read the application, board data and output targets together.",
  },
  {
    number: "02",
    title: "Clarify the scope",
    description:
      "We follow up on the gaps — component mix, utilities, floor space or sequencing.",
  },
  {
    number: "03",
    title: "Engineering discussion",
    description: "A working session on the line concept, equipment and configuration.",
  },
  {
    number: "04",
    title: "Recommend a direction",
    description: "A considered next step, with the options that fit the requirement.",
  },
];

export default function DiscussProjectPage() {
  return (
    <div className="flex w-full flex-col">
      <PageHero
        eyebrow="Project Brief"
        title="Discuss Your SMT Manufacturing Project"
        description="A new line, extra capacity, an equipment upgrade or a specific application — a short brief is enough to start the conversation."
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Discuss Your Project" }]}
        primary={{ label: "Start Your Brief", href: "#project-form" }}
        secondary={{ label: "General Contact", href: "/contact-us" }}
      />

      <Section
        id="project-form"
        tone="container-low"
        className="scroll-mt-24"
        aria-labelledby="project-form-title"
      >
        <Container>
          <SectionHeader
            align="split"
            eyebrow="Project Brief"
            title="Share What You Are Planning"
            description="Only the contact details and your overview are required. Project details are optional — share what you have."
            titleId="project-form-title"
          />

          <div className="grid grid-cols-1 gap-space-xl lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <Suspense fallback={<EnquiryFormSkeleton />}>
                <PrefilledEnquiryForm
                  variant="project"
                  defaultEnquiryType="new-smt-line"
                />
              </Suspense>
            </div>

            <aside className="space-y-space-lg lg:col-span-5">
              <div className="rounded-xl border border-surface-variant bg-surface-container-lowest p-space-lg">
                <h3 className="mb-space-md font-headline-sm text-on-surface">
                  What We&apos;ll Cover
                </h3>
                <ul className="space-y-space-sm">
                  {coverage.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-space-sm font-body-sm leading-relaxed text-on-surface-variant"
                    >
                      <Icon
                        name="check_circle"
                        size="sm"
                        className="mt-0.5 shrink-0 text-secondary"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-surface-variant bg-surface-container-lowest p-space-lg">
                <h3 className="mb-space-md font-headline-sm text-on-surface">
                  Useful Inputs
                </h3>
                <ul className="space-y-space-sm">
                  {usefulInputs.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-space-sm font-body-sm leading-relaxed text-on-surface-variant"
                    >
                      <Icon
                        name="chevron_right"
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
                  No Specification Yet?
                </h3>
                <p className="font-body-sm leading-relaxed text-on-surface-variant">
                  Send the outline and we can work through the details together. A general
                  enquiry is the right place to start if you are still exploring.
                </p>
                <Button
                  href="/contact-us"
                  variant="outline"
                  className="mt-space-md"
                  icon="arrow_forward"
                >
                  Send a General Enquiry
                </Button>
              </div>

              <div className="flex items-start gap-space-sm rounded-xl border border-surface-variant bg-surface-container-low p-space-lg">
                <Icon
                  name="verified"
                  size="sm"
                  className="mt-0.5 shrink-0 text-secondary"
                />
                <p className="font-body-sm leading-relaxed text-on-surface-variant">
                  {site.shortName} has supported SMT and PCBA manufacturing projects for
                  over {site.yearsExperience} years, with an association with{" "}
                  {site.juki.manufacturer} Corporation, {site.juki.origin}.
                </p>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      <Section tone="surface" aria-labelledby="project-process-title">
        <Container>
          <SectionHeader
            align="split"
            eyebrow="After You Send"
            title="What Happens With Your Brief"
            description="The brief is a starting point for an engineering conversation, not a final specification."
            titleId="project-process-title"
          />

          <div className="grid grid-cols-1 gap-space-lg sm:grid-cols-2 lg:grid-cols-4">
            {projectSteps.map((step) => (
              <div
                key={step.number}
                className="rounded-xl border border-surface-variant bg-surface-container-low p-space-lg"
              >
                <span
                  aria-hidden="true"
                  className="mb-space-sm block font-headline-xl text-secondary/30"
                >
                  {step.number}
                </span>
                <h3 className="mb-space-xs font-headline-sm text-on-surface">
                  {step.title}
                </h3>
                <p className="font-body-sm leading-relaxed text-on-surface-variant">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </div>
  );
}
