import Link from "next/link";
import { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

type GradientButtonProps = {
  children: ReactNode;
  href: string;
  variant?: "primary" | "secondary";
  className?: string;
};

export function GradientButton({ children, href, variant = "primary", className }: GradientButtonProps) {
  const isInternal = href.startsWith("/");
  const classes = cn(
    "group relative inline-flex min-h-11 items-center justify-center gap-2 overflow-hidden rounded-lg border px-5 py-3 text-sm font-bold transition duration-200",
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-crimson-500/70 focus-visible:ring-offset-2 focus-visible:ring-offset-abyss-950",
    variant === "primary" &&
      "border-crimson-500/80 bg-gradient-to-b from-crimson-500 to-crimson-700 text-white shadow-crimson before:absolute before:inset-0 before:origin-left before:scale-x-0 before:bg-white/14 before:transition-transform before:duration-300 hover:from-crimson-500 hover:to-crimson-600 hover:before:scale-x-100",
    variant === "secondary" &&
      "border-white/10 bg-white/[0.035] text-bone-50 hover:border-crimson-500/60 hover:bg-crimson-500/10",
    className,
  );

  const content = (
    <span className="relative z-10 inline-flex items-center gap-2">
      {children}
      <ArrowUpRight size={16} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </span>
  );

  if (isInternal) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <a href={href} className={classes}>
      {content}
    </a>
  );
}
