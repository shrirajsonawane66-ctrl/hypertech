import Link from "next/link";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";

export default function NotFound() {
  return (
    <div className="flex w-full flex-col">
      <section className="flex min-h-[520px] w-full items-center bg-primary py-space-xl text-on-primary">
        <Container className="flex flex-col items-start">
          <div className="mb-space-md inline-flex items-center gap-space-xs rounded-lg border border-secondary/20 bg-primary-container/80 px-space-md py-space-xs text-secondary-fixed-dim">
            <Icon name="error" size="sm" />
            <span className="font-label-md uppercase tracking-wider">Error 404</span>
          </div>

          <h1 className="max-w-3xl font-headline-xl text-4xl leading-tight tracking-tight text-on-primary sm:text-5xl">
            This page could not be found
          </h1>

          <p className="mt-space-md max-w-2xl font-body-lg text-lg text-primary-fixed-dim">
            The link may be out of date, or the page may have moved. The sections below
            cover everything currently published.
          </p>

          <div className="mt-space-xl flex flex-wrap items-center gap-space-md">
            <Button href="/" variant="onDarkPrimary" icon="arrow_forward">
              Back to Home
            </Button>
            <Button href="/products" variant="onDarkSecondary">
              Browse Products
            </Button>
            <Button href="/contact-us" variant="onDarkSecondary">
              Contact Us
            </Button>
          </div>
        </Container>
      </section>

      <section className="w-full bg-surface py-space-xl">
        <Container>
          <h2 className="font-headline-lg text-2xl text-on-surface">Where to go next</h2>
          <ul className="mt-space-lg grid grid-cols-1 gap-space-md sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Solutions", href: "/solutions", icon: "hub" },
              { label: "Products", href: "/products", icon: "precision_manufacturing" },
              { label: "Services", href: "/services", icon: "engineering" },
              { label: "About Us", href: "/about-us", icon: "factory" },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex h-full items-center gap-space-sm rounded-xl border border-surface-variant bg-surface-container-low p-space-lg font-body-md text-on-surface transition-colors hover:border-secondary/40 hover:bg-surface-container"
                >
                  <Icon name={item.icon} size="sm" className="text-secondary" />
                  {item.label}
                  <Icon
                    name="arrow_forward"
                    size="xs"
                    className="ml-auto text-on-surface-variant"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </div>
  );
}
