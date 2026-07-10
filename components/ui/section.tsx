import { cn } from "@/lib/utils";

export type SectionProps = React.HTMLAttributes<HTMLElement>;

export function Section({ className, children, ...props }: SectionProps) {
  return (
    <section className={cn("py-section", className)} {...props}>
      {children}
    </section>
  );
}
