import { ReactNode } from "react";
import { cn } from "@/lib/cn";

type BadgeProps = {
  children: ReactNode;
  className?: string;
};

export function Badge({ children, className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-2 rounded-full border border-crimson-500/30 bg-crimson-500/10 px-3 py-1.5 font-mono text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-crimson-300 shadow-[0_0_22px_rgba(255,36,79,0.12)]",
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-crimson-500 shadow-crimson" />
      {children}
    </span>
  );
}
