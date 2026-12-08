"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { Icon } from "@/components/ui/Icon";
import { getCategories } from "@/data/categories";
import { cn } from "@/lib/utils";

export function SolutionsMenu() {
  const pathname = usePathname();
  const categories = getCategories();
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const isActive = pathname.startsWith("/solutions");

  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: PointerEvent) {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={wrapperRef}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setOpen(false);
        }
      }}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls="solutions-menu"
        aria-current={isActive ? "page" : undefined}
        onClick={() => setOpen((value) => !value)}
        className={cn(
          "flex items-center gap-space-xs text-body-md transition-colors",
          isActive
            ? "font-semibold text-primary"
            : "text-on-surface-variant hover:text-on-surface",
        )}
      >
        Solutions
        <Icon
          name="expand_more"
          size="xs"
          className={cn("transition-transform", open && "rotate-180")}
        />
      </button>

      {open ? (
        <div
          id="solutions-menu"
          className="absolute left-1/2 top-full w-80 -translate-x-1/2 pt-space-sm"
        >
          <div className="rounded-xl border border-surface-variant bg-surface p-space-sm shadow-md">
            <ul className="flex flex-col">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/solutions/${category.slug}`}
                    onClick={() => setOpen(false)}
                    className="flex items-start gap-space-md rounded-lg p-space-md transition-colors hover:bg-surface-container-low"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-container text-on-primary">
                      <Icon name={category.icon} size="sm" />
                    </span>
                    <span>
                      <span className="block font-headline-sm text-on-surface">
                        {category.shortName}
                      </span>
                      <span className="mt-space-xs block font-body-sm text-on-surface-variant">
                        {category.summary}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-space-xs border-t border-surface-variant pt-space-xs">
              <Link
                href="/solutions"
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-lg px-space-md py-space-sm font-label-md font-semibold text-secondary hover:bg-surface-container-low"
              >
                View all solutions
                <Icon name="arrow_forward" size="xs" />
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
