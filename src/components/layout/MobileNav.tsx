"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { getCategories } from "@/data/categories";
import { primaryNav } from "@/config/site";
import { cn } from "@/lib/utils";

type MobileNavProps = {
  open: boolean;
  onClose: () => void;
  pathname: string;
};

function isItemActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function MobileNav({ open, onClose, pathname }: MobileNavProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const [solutionsOpen, setSolutionsOpen] = useState(pathname.startsWith("/solutions"));
  const categories = getCategories();

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const panel = panelRef.current;

    function getFocusable(): HTMLElement[] {
      if (!panel) return [];
      return Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);
    }

    getFocusable()[0]?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = getFocusable();
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] lg:hidden">
      <button
        type="button"
        tabIndex={-1}
        aria-label="Close navigation"
        onClick={onClose}
        className="absolute inset-0 h-full w-full bg-primary/40 backdrop-blur-sm"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className="absolute right-0 top-0 flex h-full w-full max-w-sm flex-col bg-surface shadow-xl"
      >
        <div className="flex h-20 shrink-0 items-center justify-between border-b border-surface-variant px-gutter">
          <Logo />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-on-surface hover:bg-surface-container-low"
          >
            <Icon name="close" />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-gutter py-space-lg">
          <ul className="flex flex-col">
            {primaryNav.map((item) => {
              const active = isItemActive(pathname, item.href);

              if (item.href === "/solutions") {
                return (
                  <li key={item.href} className="border-b border-surface-variant">
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        onClick={onClose}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex-1 py-space-md font-body-lg",
                          active
                            ? "font-semibold text-primary"
                            : "text-on-surface-variant",
                        )}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setSolutionsOpen((value) => !value)}
                        aria-expanded={solutionsOpen}
                        aria-controls="mobile-solutions"
                        aria-label={
                          solutionsOpen
                            ? "Collapse solution categories"
                            : "Expand solution categories"
                        }
                        className="flex h-10 w-10 items-center justify-center rounded-lg text-on-surface-variant hover:bg-surface-container-low"
                      >
                        <Icon
                          name="expand_more"
                          className={cn(
                            "transition-transform",
                            solutionsOpen && "rotate-180",
                          )}
                        />
                      </button>
                    </div>
                    {solutionsOpen ? (
                      <ul
                        id="mobile-solutions"
                        className="mb-space-sm flex flex-col border-l border-surface-variant pl-space-md"
                      >
                        {categories.map((category) => (
                          <li key={category.slug}>
                            <Link
                              href={`/solutions/${category.slug}`}
                              onClick={onClose}
                              className="flex items-center gap-space-sm py-space-sm font-body-sm text-on-surface-variant"
                            >
                              <Icon
                                name={category.icon}
                                size="sm"
                                className="text-secondary"
                              />
                              {category.shortName}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                );
              }

              return (
                <li key={item.href} className="border-b border-surface-variant">
                  <Link
                    href={item.href}
                    onClick={onClose}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "block py-space-md font-body-lg",
                      active ? "font-semibold text-primary" : "text-on-surface-variant",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="shrink-0 border-t border-surface-variant p-gutter">
          <Button
            href="/discuss-project"
            onClick={onClose}
            variant="primary"
            icon="arrow_forward"
            className="w-full"
          >
            Discuss Your Project
          </Button>
        </div>
      </div>
    </div>
  );
}
