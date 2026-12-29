import type { ReactNode } from "react";

type TechnologyBadgeProps = {
  children: ReactNode;
  className?: string;
};

export function TechnologyBadge({
  children,
  className = "",
}: TechnologyBadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-md border border-border bg-card px-2.5 py-1 text-xs font-medium text-muted ${className}`}
    >
      {children}
    </span>
  );
}
