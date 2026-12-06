import type { ReactNode } from "react";
import { cn } from "../../lib/cn";

export function Section({
  id,
  children,
  className,
  labelledBy,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cn("relative py-20 md:py-28", className)}>
      <div className="mx-auto w-full max-w-content px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}
