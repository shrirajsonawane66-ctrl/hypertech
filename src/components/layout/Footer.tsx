import Link from "next/link";

import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { footerNavigation, legalNavigation, site } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();
  const hasAddress = site.contact.addressLines.length > 0;
  const showLegalLinks = site.flags.showLegalLinks;

  return (
    <footer className="w-full border-t border-surface-variant bg-surface-container-low py-space-xl">
      <div className="mx-auto mb-space-xl grid max-w-7xl grid-cols-1 gap-space-xl px-gutter md:grid-cols-4">
        <div>
          <div className="mb-space-md">
            <Logo variant="footer" />
          </div>
          <p className="text-body-sm text-on-surface-variant">
            Advanced Surface Mount Technology and PCBA enterprise solutions engineered for
            precision manufacturing.
          </p>
        </div>

        <div>
          <h2 className="mb-space-md font-headline-sm text-on-surface">Navigation</h2>
          <ul className="space-y-space-sm">
            {footerNavigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-body-sm text-on-surface-variant hover:text-on-surface"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-space-md font-headline-sm text-on-surface">Compliance</h2>
          <ul className="space-y-space-sm">
            {showLegalLinks
              ? legalNavigation.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-body-sm text-on-surface-variant hover:text-on-surface"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))
              : null}
            <li>
              <Link
                href="/about-us"
                className="text-body-sm text-on-surface-variant hover:text-on-surface"
              >
                JUKI Association
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mb-space-md font-headline-sm text-on-surface">
            {hasAddress ? "Global Headquarters" : "Global Association"}
          </h2>
          {hasAddress ? (
            site.contact.addressLines.map((line) => (
              <p key={line} className="text-body-sm text-on-surface-variant last:mb-0">
                {line}
              </p>
            ))
          ) : (
            <p className="text-body-sm text-on-surface-variant">
              Associated with JUKI Corporation, {site.juki.origin}.
            </p>
          )}
          <Link
            href="/about-us"
            className="mt-space-sm inline-flex items-center gap-space-xs text-body-sm text-secondary hover:text-primary"
          >
            About the association
            <Icon name="arrow_forward" size="xs" />
          </Link>
          {site.contact.email ? (
            <a
              href={`mailto:${site.contact.email}`}
              className="mt-space-sm inline-flex items-center gap-space-xs text-body-sm text-secondary hover:text-primary"
            >
              <Icon name="mail" size="xs" />
              {site.contact.email}
            </a>
          ) : null}
          {site.contact.phone ? (
            <a
              href={`tel:${site.contact.phone.replace(/\s/g, "")}`}
              className="mt-space-sm flex items-center gap-space-xs text-body-sm text-secondary hover:text-primary"
            >
              <Icon name="call" size="xs" />
              {site.contact.phone}
            </a>
          ) : null}
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between border-t border-surface-variant px-gutter pt-space-lg text-body-sm text-on-surface-variant sm:flex-row">
        <p>
          © {year} {site.name}. All rights reserved.
        </p>
        <div className="mt-space-sm flex gap-space-lg sm:mt-0">
          <Link href="/services#support" className="hover:text-on-surface">
            Support
          </Link>
          {showLegalLinks ? (
            <Link href="/privacy-policy" className="hover:text-on-surface">
              Privacy
            </Link>
          ) : null}
          <Link href="/contact-us" className="hover:text-on-surface">
            Contact
          </Link>
        </div>
      </div>
    </footer>
  );
}
