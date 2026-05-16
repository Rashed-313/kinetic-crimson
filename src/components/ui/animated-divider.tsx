import { cn } from "@/lib/cn";

type AnimatedDividerProps = {
  className?: string;
};

export function AnimatedDivider({ className }: AnimatedDividerProps) {
  return (
    <div className={cn("relative h-px w-full overflow-hidden bg-white/10", className)} aria-hidden="true">
      <span className="absolute left-0 top-0 h-px w-1/3 bg-gradient-to-r from-transparent via-crimson-500 to-transparent shadow-crimson" />
    </div>
  );
}
