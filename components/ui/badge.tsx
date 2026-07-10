import { cn } from "@/lib/utils";

export type BadgeVariant = "primary" | "secondary" | "outline" | "inverse";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const variantStyles: Record<BadgeVariant, string> = {
  primary: "bg-primary-subtle text-primary",
  secondary: "bg-text-primary text-text-inverse",
  outline: "border border-border text-text-secondary",
  inverse: "border border-white/40 bg-white/10 text-text-inverse",
};

export function Badge({
  className,
  variant = "primary",
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-badge px-2.5 py-0.5 text-caption font-medium tracking-label uppercase",
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
