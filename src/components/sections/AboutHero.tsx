import Image from "next/image";

import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { site } from "@/config/site";

const facts = [
  { icon: "history", label: "Experience", value: `${site.yearsExperience}+ years` },
  {
    icon: "handshake",
    label: "Association",
    value: "JUKI Corporation, Japan",
  },
  {
    icon: "precision_manufacturing",
    label: "Focus",
    value: "SMT & PCBA manufacturing",
  },
] as const;

export function AboutHero() {
  return (
    <section className="relative flex min-h-[600px] w-full items-center overflow-hidden bg-primary">
      <div className="absolute inset-0 z-0 opacity-30">
        <Image
          src="/placeholders/facility-hero.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-primary via-primary/90 to-primary/40" />

      <div className="relative z-20 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-space-xl px-gutter py-space-xl lg:grid-cols-12">
        <div className="flex flex-col items-start text-on-primary lg:col-span-7">
          <div className="mb-space-md inline-flex items-center gap-space-xs rounded-lg border border-secondary/20 bg-primary-container/80 px-space-md py-space-xs text-secondary-fixed-dim">
            <Icon name="verified" size="sm" />
            <span className="font-label-md uppercase tracking-wider">
              About Hi-Tech SMT
            </span>
          </div>

          <h1 className="mb-space-md font-headline-xl text-4xl leading-tight tracking-tight text-on-primary sm:text-5xl lg:text-6xl">
            Your Trusted Partner for Advanced SMT &amp; PCBA Manufacturing
          </h1>

          <p className="mb-space-xl max-w-2xl font-body-lg text-lg text-primary-fixed-dim">
            Over two decades of practical electronics manufacturing experience, built on
            long-term work with Juki Corporation&apos;s SMT Division and a focus on
            complete PCBA production support.
          </p>

          <div className="flex flex-wrap items-center gap-space-md">
            <Button href="/solutions" variant="onDarkPrimary" icon="arrow_forward">
              Explore Our Solutions
            </Button>
            <Button href="/contact-us" variant="onDarkSecondary">
              Contact Our Team
            </Button>
          </div>
        </div>

        <div className="hidden lg:col-span-5 lg:block">
          <div className="rounded-xl border border-secondary/20 bg-primary-container/60 p-space-xl shadow-2xl backdrop-blur-md">
            <span className="font-label-sm uppercase tracking-wider text-secondary-fixed-dim">
              Company at a glance
            </span>

            <dl className="mt-space-md space-y-space-md">
              {facts.map((fact) => (
                <div
                  key={fact.label}
                  className="flex items-start gap-space-md border-b border-secondary/20 pb-space-md last:border-b-0 last:pb-0"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-secondary-fixed-dim">
                    <Icon name={fact.icon} size="sm" />
                  </span>
                  <div>
                    <dt className="font-label-sm uppercase tracking-wider text-primary-fixed-dim">
                      {fact.label}
                    </dt>
                    <dd className="font-body-md text-on-primary">{fact.value}</dd>
                  </div>
                </div>
              ))}
            </dl>

            <p className="mt-space-lg border-t border-secondary/20 pt-space-md font-body-sm text-primary-fixed-dim">
              Project coordination partner associated with JUKI Corporation, Japan.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
