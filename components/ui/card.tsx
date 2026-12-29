import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

type CardProps<T extends ElementType> = {
  as?: T;
  children: ReactNode;
  interactive?: boolean;
  className?: string;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "children" | "className">;

export function Card<T extends ElementType = "article">({
  as,
  children,
  interactive = false,
  className = "",
  ...props
}: CardProps<T>) {
  const Component = as ?? "article";

  return (
    <Component
      className={`rounded-xl border border-border bg-card ${interactive ? "card-lift" : ""} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
