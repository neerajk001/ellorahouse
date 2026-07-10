"use client";

import { FadeUp } from "@/components/motion/fade-up";
import { cn } from "@/lib/utils";

export interface SectionHeaderProps {
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeader({
  title,
  description,
  className,
}: SectionHeaderProps) {
  return (
    <FadeUp className={cn("mx-auto max-w-2xl text-center", className)}>
      <h2 className="text-h2 font-medium tracking-heading text-text-primary">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-body-lg text-text-secondary">{description}</p>
      )}
    </FadeUp>
  );
}
