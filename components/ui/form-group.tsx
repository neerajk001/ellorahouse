import { cn } from "@/lib/utils";

export type FormGroupProps = React.HTMLAttributes<HTMLDivElement>;

export function FormGroup({ className, children, ...props }: FormGroupProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)} {...props}>
      {children}
    </div>
  );
}
