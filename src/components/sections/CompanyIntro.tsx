import Image from "next/image";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { StatTile } from "@/components/ui/StatTile";
import { site } from "@/config/site";

export function CompanyIntro() {
  return (
    <section className="w-full bg-surface py-space-xl">
      <Container className="grid grid-cols-1 items-center gap-space-xl lg:grid-cols-12">
        <div className="flex flex-col items-start lg:col-span-6">
          <span className="mb-space-xs font-label-md uppercase tracking-wider text-secondary">
            Established Expertise
          </span>
          <h2 className="mb-space-md font-headline-lg text-3xl text-on-surface sm:text-4xl">
            Your Trusted Partner in Electronics Manufacturing
          </h2>
          <p className="mb-space-lg font-body-lg leading-relaxed text-on-surface-variant">
            Hi-Tech SMT is a trusted provider of SMT and PCBA manufacturing solutions with
            over {site.yearsExperience} years of industry experience. Leveraging extensive
            expertise gained through association with Juki Corporation, Japan. We help
            electronics manufacturers build efficient, reliable, and future-ready
            production facilities. Our commitment to technical excellence, customer
            satisfaction, and innovative manufacturing solutions makes us the preferred
            partner for companies seeking world-class SMT equipment and production
            support.
          </p>

          <div className="mb-space-xl grid w-full grid-cols-2 gap-space-lg">
            <StatTile
              value={`${site.yearsExperience}+`}
              label="Years of Industry Experience"
            />
            <StatTile value="JUKI" label="Corporation, Japan — Association" />
          </div>

          <Button href="/about-us" icon="arrow_forward">
            Discover Our Company
          </Button>
        </div>

        <div className="lg:col-span-6">
          <div className="relative h-[450px] overflow-hidden rounded-xl bg-surface-container-high shadow-xl">
            <Image
              src="/placeholders/facility-floor.webp"
              alt="Electronics manufacturing facility floor with SMT production equipment"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 flex items-end bg-gradient-to-t from-primary/60 via-transparent to-transparent p-space-xl">
              <div className="text-on-primary">
                <span className="font-label-md uppercase tracking-wider text-secondary-fixed-dim">
                  JUKI Association
                </span>
                <p className="font-headline-md text-on-primary">
                  Project coordination &amp; technical support
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
