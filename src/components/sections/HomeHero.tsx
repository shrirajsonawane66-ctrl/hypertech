import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

type TelemetryRow = {
  label: string;
  value: string;
  width: string;
};

const jm20Rows: TelemetryRow[] = [
  { label: "Insertion speed (vacuum)", value: "0.8 sec/part", width: "w-[80%]" },
  {
    label: "Vision placement accuracy",
    value: "±0.04 mm",
    width: "w-[95%]",
  },
  { label: "8 mm tape feeders", value: "80", width: "w-full" },
];

export function HomeHero() {
  return (
    <section className="relative flex min-h-[870px] w-full items-center justify-center overflow-hidden bg-primary">
      <div className="absolute inset-0 z-0 opacity-40">
        <Image
          src="/placeholders/facility-hero.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-primary via-primary/90 to-transparent" />

      <div className="relative z-20 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-space-xl px-gutter py-space-xl lg:grid-cols-12">
        <div className="flex flex-col items-start text-on-primary lg:col-span-8">
          <div className="mb-space-md inline-flex items-center gap-space-xs rounded-lg border border-secondary/20 bg-primary-container/80 px-space-md py-space-xs text-secondary-fixed-dim">
            <Icon name="verified" size="sm" />
            <span className="font-label-md uppercase tracking-wider">
              Enterprise SMT &amp; PCBA Solutions
            </span>
          </div>

          <h1 className="mb-space-md font-headline-xl text-4xl leading-tight tracking-tight text-on-primary sm:text-5xl lg:text-6xl">
            Engineering Smarter SMT &amp; PCBA Manufacturing Solutions
          </h1>

          <p className="mb-space-xl max-w-2xl font-body-lg text-lg text-primary-fixed-dim">
            Empowering electronics manufacturers with world-class surface mount technology
            equipment, expert factory automation guidance, and end-to-end production line
            optimization.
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

        <div className="hidden lg:col-span-4 lg:block">
          <div className="flex flex-col gap-space-lg rounded-xl border border-secondary/20 bg-primary-container/60 p-space-xl shadow-2xl backdrop-blur-md">
            <div className="flex items-center justify-between gap-space-sm border-b border-secondary/20 pb-space-md">
              <span className="font-headline-sm text-on-primary">
                At a glance — JUKI JM-20
              </span>
              <span className="font-label-sm uppercase tracking-wider text-secondary-fixed-dim">
                JUKI
              </span>
            </div>

            <div className="space-y-space-md">
              {jm20Rows.map((row) => (
                <div key={row.label}>
                  <div className="mb-space-xs flex justify-between text-body-sm text-primary-fixed-dim">
                    <span>{row.label}</span>
                    <span className="font-semibold text-on-primary">{row.value}</span>
                  </div>
                  <div
                    aria-hidden="true"
                    className="h-2 w-full overflow-hidden rounded-full bg-primary"
                  >
                    <div
                      className={`h-full rounded-full bg-secondary-fixed ${row.width}`}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-secondary/20 pt-space-sm">
              <Link
                href="/products/juki-jm-20"
                className="flex items-center justify-between text-body-sm text-secondary-fixed-dim transition-colors hover:text-on-primary"
              >
                View JM-20 specifications
                <Icon name="arrow_forward" size="xs" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
