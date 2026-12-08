import type { Metadata } from "next";

import { ServicesList } from "@/components/sections/ServicesList";
import { Container } from "@/components/ui/Container";
import { DarkCtaBand } from "@/components/ui/DarkCtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "SMT line planning, PCBA manufacturing support, equipment selection and project coordination from Hi-Tech SMT Systems.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return (
    <div className="flex w-full flex-col">
      <PageHero
        eyebrow="Services"
        title="Engineering Support From Planning to Production"
        description={`Practical SMT and PCBA manufacturing support built on more than ${site.yearsExperience} years of industry experience.`}
        primary={{ label: "Discuss Your Project", href: "/discuss-project" }}
        secondary={{ label: "Explore Solutions", href: "/solutions" }}
      />

      <Section tone="surface" aria-labelledby="services-list-title">
        <Container>
          <SectionHeader
            align="split"
            eyebrow="Capabilities"
            title="What We Help You Deliver"
            description="Each service is delivered by the same team that supports your SMT line, through-hole automation and component storage decisions."
            titleId="services-list-title"
          />

          <ServicesList />
        </Container>
      </Section>

      <DarkCtaBand
        id="support"
        title="Need Support for a New or Existing Line?"
        description="From a first site survey to production readiness, we can support the next stage of your manufacturing project."
        primaryLabel="Discuss Your Project"
        primaryHref="/discuss-project"
        secondaryLabel="Contact Us"
        secondaryHref="/contact-us"
      />
    </div>
  );
}
