import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";

import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

type ButtonVariant =
  "primary" | "primarySmall" | "onDarkPrimary" | "onDarkSecondary" | "outline";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-on-primary font-label-md px-space-xl py-space-md rounded-lg hover:bg-secondary transition-colors",
  primarySmall:
    "bg-primary text-on-primary font-label-md px-space-lg py-space-sm rounded-lg hover:bg-secondary transition-colors",
  onDarkPrimary:
    "bg-secondary-fixed text-on-secondary-fixed font-label-md px-space-xl py-space-md rounded-lg hover:bg-tertiary-fixed-dim transition-all shadow-lg",
  onDarkSecondary:
    "bg-primary-container text-on-primary font-label-md px-space-xl py-space-md rounded-lg hover:bg-primary-container/80 transition-all border border-secondary/30",
  outline:
    "bg-surface text-on-surface font-label-md px-space-xl py-space-md rounded-lg border border-surface-variant hover:border-secondary transition-colors",
};

type CommonProps = {
  children: ReactNode;
  variant?: ButtonVariant;
  icon?: string;
  iconSize?: "xs" | "sm" | "md" | "lg";
  className?: string;
};

type LinkButtonProps = CommonProps & {
  href: string;
  target?: string;
  rel?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  type?: never;
  disabled?: never;
};

type NativeButtonProps = CommonProps & {
  href?: never;
  type?: "button" | "submit" | "reset";
  onClick?: MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
  name?: string;
  value?: string;
  form?: string;
};

type ButtonProps = LinkButtonProps | NativeButtonProps;

const baseClasses =
  "inline-flex items-center justify-center gap-space-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2";

function isLinkButton(props: ButtonProps): props is LinkButtonProps {
  return typeof props.href === "string";
}

export function Button(props: ButtonProps) {
  const { children, variant = "primary", icon, iconSize = "sm", className } = props;
  const classes = cn(baseClasses, variantClasses[variant], className);

  const content = (
    <>
      <span>{children}</span>
      {icon ? <Icon name={icon} size={iconSize} /> : null}
    </>
  );

  if (isLinkButton(props)) {
    return (
      <Link
        href={props.href}
        target={props.target}
        rel={props.rel}
        onClick={props.onClick}
        className={classes}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      onClick={props.onClick}
      disabled={props.disabled}
      name={props.name}
      value={props.value}
      form={props.form}
      className={cn(classes, props.disabled && "cursor-not-allowed opacity-60")}
    >
      {content}
    </button>
  );
}
