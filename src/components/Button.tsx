import Link from "next/link";
import clsx from "clsx";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-teal text-cream hover:bg-teal-dark shadow-sm shadow-teal/20 focus-visible:outline-teal-dark",
  secondary:
    "bg-cream text-ink border border-ink/15 hover:border-teal hover:text-teal focus-visible:outline-teal",
  ghost:
    "bg-transparent text-cream border border-cream/60 hover:bg-cream/10 focus-visible:outline-cream",
};

type BaseProps = {
  children: ReactNode;
  variant?: Variant;
  className?: string;
};

type LinkButtonProps = BaseProps & {
  href: string;
  onClick?: never;
};

type ActionButtonProps = BaseProps & {
  href?: undefined;
  onClick?: () => void;
  type?: "button" | "submit";
};

export function Button(props: LinkButtonProps | ActionButtonProps) {
  const { children, variant = "primary", className } = props;
  const classes = clsx(
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-[color,background-color,border-color,transform] duration-200 ease-out active:scale-[0.97] active:duration-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
    variantClasses[variant],
    className
  );

  if ("href" in props && props.href) {
    return (
      <Link href={props.href} className={classes}>
        {children}
      </Link>
    );
  }

  const { onClick, type = "button" } = props as ActionButtonProps;
  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
