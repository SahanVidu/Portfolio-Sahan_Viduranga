import type { ComponentPropsWithoutRef, ReactNode } from "react";

type ButtonProps = ComponentPropsWithoutRef<"a"> & {
  children: ReactNode;
  variant?: "primary" | "secondary";
};

export function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonProps) {
  const styles =
    variant === "primary"
      ? "bg-foreground text-background hover:-translate-y-0.5"
      : "border border-line bg-surface text-foreground hover:border-foreground/30";

  return (
    <a
      className={`focus-ring inline-flex h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium transition-all ${styles} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
