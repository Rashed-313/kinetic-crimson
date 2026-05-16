"use client";

import { CSSProperties, PointerEvent, ReactNode, useEffect, useRef } from "react";
import { motion } from "motion/react";
import { useClientMotion } from "@/components/animation/use-client-motion";
import { cn } from "@/lib/cn";

type SpotlightCardProps = {
  children: ReactNode;
  className?: string;
};

type SpotlightStyle = CSSProperties & {
  "--spotlight-x"?: string;
  "--spotlight-y"?: string;
};

export function SpotlightCard({ children, className }: SpotlightCardProps) {
  const canAnimate = useClientMotion();
  const frame = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (frame.current) {
        cancelAnimationFrame(frame.current);
      }
    };
  }, []);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (!canAnimate || event.pointerType !== "mouse") {
      return;
    }

    const element = event.currentTarget;
    const rect = element.getBoundingClientRect();
    const x = `${event.clientX - rect.left}px`;
    const y = `${event.clientY - rect.top}px`;

    if (frame.current) {
      cancelAnimationFrame(frame.current);
    }

    frame.current = requestAnimationFrame(() => {
      element.style.setProperty("--spotlight-x", x);
      element.style.setProperty("--spotlight-y", y);
    });
  };

  return (
    <motion.article
      onPointerMove={handlePointerMove}
      whileHover={canAnimate ? { y: -8, scale: 1.012 } : undefined}
      whileTap={canAnimate ? { scale: 0.985 } : undefined}
      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      style={
        {
          "--spotlight-x": "50%",
          "--spotlight-y": "50%",
        } as SpotlightStyle
      }
      className={cn(
        "group relative h-full overflow-hidden rounded-lg border border-white/10 bg-white/[0.045] p-5 shadow-panel backdrop-blur-xl",
        "transition duration-300 hover:border-crimson-500/40 hover:shadow-crimson",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-kinetic-grid bg-[length:24px_24px] opacity-[0.18]" />
      <div className="pointer-events-none absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_var(--spotlight-x)_var(--spotlight-y),rgba(255,36,79,0.18),transparent_15rem)]" />
      </div>
      <div className="pointer-events-none absolute -right-20 -top-20 size-48 rounded-full bg-crimson-500/10 blur-3xl transition duration-300 group-hover:bg-crimson-500/16 max-sm:hidden" />
      <div className="relative">{children}</div>
    </motion.article>
  );
}
