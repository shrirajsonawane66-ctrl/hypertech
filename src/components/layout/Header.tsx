"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useState } from "react";

import { MobileNav } from "@/components/layout/MobileNav";
import { SolutionsMenu } from "@/components/layout/SolutionsMenu";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { primaryNav } from "@/config/site";
import { cn } from "@/lib/utils";

function isItemActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  return (
    <>
      <header className="fixed top-0 z-50 w-full bg-surface/90 shadow-[0_1px_8px_rgba(0,0,0,0.04)] backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-gutter">
          <Logo />

          <nav aria-label="Primary" className="hidden items-center gap-space-xl lg:flex">
            {primaryNav.map((item) => {
              if (item.href === "/solutions") {
                return <SolutionsMenu key={item.href} />;
              }

              const active = isItemActive(pathname, item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "transition-colors",
                    active
                      ? "font-semibold text-primary"
                      : "text-body-md text-on-surface-variant hover:text-on-surface",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-space-md">
            <div className="hidden sm:block">
              <Button href="/discuss-project" variant="primarySmall">
                Discuss Your Project
              </Button>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              className="flex h-10 w-10 items-center justify-center rounded-lg text-on-surface hover:bg-surface-container-low lg:hidden"
            >
              <Icon name="menu" />
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-navigation">
        <MobileNav open={mobileOpen} onClose={closeMobile} pathname={pathname} />
      </div>
    </>
  );
}
