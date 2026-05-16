import { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

type GlowCardProps = {
  children: ReactNode;
  className?: string;
  intensity?: "soft" | "strong";
} & HTMLAttributes<HTMLDivElement>;

export function GlowCard({ children, className, intensity = "soft", ...props }: GlowCardProps) {
  return (
    <div
      {...props}
      className={cn(
        "group relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.045] shadow-panel backdrop-blur-xl",
        "before:absolute before:inset-x-8 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-crimson-500/70 before:to-transparent",
        "after:absolute after:-right-20 after:-top-20 after:size-52 after:rounded-full after:bg-crimson-500/10 after:blur-3xl after:transition after:duration-300 max-sm:after:hidden",
        intensity === "strong" && "border-crimson-500/20 after:bg-crimson-500/16",
        className,
      )}
    >
      <div className="absolute inset-0 bg-kinetic-grid bg-[length:34px_34px] opacity-[0.22]" />
      <div className="absolute -left-20 bottom-10 h-px w-72 rotate-[-18deg] bg-gradient-to-r from-transparent via-crimson-500/40 to-transparent" />
      <div className="relative">{children}</div>
    </div>
  );
}
