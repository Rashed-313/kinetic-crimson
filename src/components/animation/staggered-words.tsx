"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/cn";
import { useClientMotion } from "@/components/animation/use-client-motion";

type StaggeredWordsProps = {
  text: string;
  highlightedWords?: string[];
  className?: string;
};

export function StaggeredWords({ text, highlightedWords = [], className }: StaggeredWordsProps) {
  const canAnimate = useClientMotion();
  const words = text.split(" ");

  return (
    <span key={canAnimate ? "animated" : "static"} className={cn("block", className)}>
      {words.map((word, index) => {
        const cleanWord = word.replace(/[.,]/g, "").toLowerCase();
        const isHighlighted = highlightedWords.some((highlight) => highlight.toLowerCase() === cleanWord);

        return (
          <motion.span
            key={`${word}-${index}`}
            className={cn("mr-[0.18em] inline-block", isHighlighted && "text-crimson-300")}
            initial={canAnimate ? { opacity: 0, y: 28 } : false}
            animate={canAnimate ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.58, delay: 0.08 + index * 0.055, ease: [0.16, 1, 0.3, 1] }}
          >
            {word}
          </motion.span>
        );
      })}
    </span>
  );
}
