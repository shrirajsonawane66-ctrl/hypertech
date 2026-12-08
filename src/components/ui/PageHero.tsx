import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";

import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { breadcrumbSchema } from "@/lib/structured-data";

type HeroCta = {
  label: string;
  href: string;
};

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description?: string;
  imageSrc?: string;
  breadcrumb?: { label: string; href?: string }[];
  primary?: HeroCta;
  secondary?: HeroCta;
};

/**
 * Compact dark hero used by interior pages (Solutions, Products, Services,
 * Contact). The Home and About pages keep their own larger hero layouts.
 */
export function PageHero({
  eyebrow,
  title,
  description,
  imageSrc = "/placeholders/facility-hero.webp",
  breadcrumb,
  primary,
  secondary,
}: PageHeroProps) {
  return (
    <section className="relative flex min-h-[480px] w-full items-center overflow-hidden bg-primary">
      {breadcrumb && breadcrumb.length > 0 ? (
        <JsonLd data={breadcrumbSchema(breadcrumb)} />
      ) : null}
      <div className="absolute inset-0 z-0 opacity-30">
        <Image
          src={imageSrc}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-primary via-primary/90 to-primary/40" />

      <div className="relative z-20 mx-auto w-full max-w-7xl px-gutter py-space-xl">
        {breadcrumb && breadcrumb.length > 0 ? (
          <nav
            aria-label="Breadcrumb"
            className="mb-space-md flex flex-wrap items-center gap-space-xs font-label-sm text-primary-fixed-dim"
          >
            {breadcrumb.map((item, index) => (
              <Fragment key={`${item.label}-${index}`}>
                {index > 0 ? (
                  <Icon
                    name="chevron_right"
                    size="xs"
                    className="text-on-primary-container"
                  />
                ) : null}
                {item.href ? (
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-on-primary"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-secondary-fixed-dim">
                    {item.label}
                  </span>
                )}
              </Fragment>
            ))}
          </nav>
        ) : null}

        <div className="mb-space-md inline-flex items-center gap-space-xs rounded-lg border border-secondary/20 bg-primary-container/80 px-space-md py-space-xs text-secondary-fixed-dim">
          <Icon name="verified" size="sm" />
          <span className="font-label-md uppercase tracking-wider">{eyebrow}</span>
        </div>

        <h1 className="max-w-4xl font-headline-xl text-4xl leading-tight tracking-tight text-on-primary sm:text-5xl">
          {title}
        </h1>

        {description ? (
          <p className="mt-space-md max-w-2xl font-body-lg text-lg text-primary-fixed-dim">
            {description}
          </p>
        ) : null}

        {primary || secondary ? (
          <div className="mt-space-xl flex flex-wrap items-center gap-space-md">
            {primary ? (
              <Button href={primary.href} variant="onDarkPrimary" icon="arrow_forward">
                {primary.label}
              </Button>
            ) : null}
            {secondary ? (
              <Button href={secondary.href} variant="onDarkSecondary">
                {secondary.label}
              </Button>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
