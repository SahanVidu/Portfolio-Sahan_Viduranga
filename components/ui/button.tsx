import type {
  ComponentPropsWithoutRef,
  ReactNode,
} from "react";

type SharedProps = {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md";
  className?: string;
};

type ButtonProps = SharedProps &
  (
    | ({ href: string } & Omit<ComponentPropsWithoutRef<"a">, "href" | "className">)
    | ({ href?: undefined } & Omit<ComponentPropsWithoutRef<"button">, "className">)
  );

export function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ButtonProps) {
  const styles = {
    primary: "bg-accent text-white shadow-sm hover:bg-accent/90",
    secondary: "border border-border bg-card text-foreground hover:bg-surface",
    ghost: "text-muted hover:bg-card hover:text-foreground",
  }[variant];

  const sizes = {
    sm: "h-9 px-4 text-xs",
    md: "h-11 px-5 text-sm",
  }[size];

  const classes =
    `focus-ring inline-flex shrink-0 items-center justify-center gap-2 rounded-lg font-medium transition-colors ${sizes} ${styles} ${className}`;

  if ("href" in props && props.href) {
    const { href, ...anchorProps } = props;
    return (
      <a className={classes} href={href} {...anchorProps}>
        {children}
      </a>
    );
  }

  const buttonProps = props as Omit<
    ComponentPropsWithoutRef<"button">,
    "className"
  >;

  return (
    <button type="button" className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
