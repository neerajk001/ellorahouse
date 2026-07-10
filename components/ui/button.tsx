"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "outline" | "inverse";
export type ButtonSize = "default" | "sm" | "lg";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  target?: string;
  rel?: string;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-text-inverse hover:bg-primary-hover focus-visible:ring-primary/30",
  secondary:
    "bg-text-primary text-text-inverse hover:bg-text-secondary focus-visible:ring-text-primary/30",
  outline:
    "border border-border bg-surface text-text-primary hover:border-text-primary hover:bg-background hover:text-text-primary focus-visible:ring-text-primary/20",
  inverse:
    "border border-white/40 bg-transparent text-text-inverse hover:border-white hover:bg-white hover:text-text-primary focus-visible:ring-white/30",
};

const sizeStyles: Record<ButtonSize, string> = {
  default: "h-12 px-6 text-base",
  sm: "h-9 px-4 text-sm",
  lg: "h-14 px-8 text-lg",
};

export function Button({
  className,
  variant = "primary",
  size = "default",
  href,
  children,
  ...props
}: ButtonProps) {
  const shouldReduceMotion = useReducedMotion();
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-button font-medium transition-colors duration-200",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "disabled:pointer-events-none disabled:opacity-60",
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  const motionProps = shouldReduceMotion
    ? { transition: { duration: 0.2, ease: [0, 0, 0.2, 1] as const } }
    : {
        whileHover: { y: -2 },
        whileTap: { scale: 0.98 },
        transition: { duration: 0.2, ease: [0, 0, 0.2, 1] as const },
      };

  if (href) {
    return (
      <motion.a
        className={classes}
        href={href}
        {...motionProps}
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        {...(props as any)} // Cast needed because ButtonProps extends ButtonHTMLAttributes, whose native animation/drag handlers conflict with Framer Motion's props.
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      className={classes}
      {...motionProps}
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      {...(props as any)} // Cast needed because ButtonProps extends ButtonHTMLAttributes, whose native animation/drag handlers conflict with Framer Motion's props.
    >
      {children}
    </motion.button>
  );
}
