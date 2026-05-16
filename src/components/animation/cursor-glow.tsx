"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useClientMotion } from "@/components/animation/use-client-motion";

export function CursorGlow() {
  const canAnimate = useClientMotion();
  const [isFinePointer, setIsFinePointer] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 90, damping: 24, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 90, damping: 24, mass: 0.35 });
  const frame = useRef<number | null>(null);

  useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    const updatePointerMode = () => setIsFinePointer(media.matches);

    updatePointerMode();
    media.addEventListener("change", updatePointerMode);

    return () => media.removeEventListener("change", updatePointerMode);
  }, []);

  useEffect(() => {
    if (!canAnimate || !isFinePointer) {
      return;
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (frame.current) {
        cancelAnimationFrame(frame.current);
      }

      frame.current = requestAnimationFrame(() => {
        rawX.set(event.clientX);
        rawY.set(event.clientY);
        setIsVisible(true);
      });
    };

    const handlePointerLeave = () => setIsVisible(false);

    window.addEventListener("pointermove", handlePointerMove);
    document.documentElement.addEventListener("mouseleave", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("mouseleave", handlePointerLeave);
      if (frame.current) {
        cancelAnimationFrame(frame.current);
      }
    };
  }, [canAnimate, isFinePointer, rawX, rawY]);

  if (!canAnimate || !isFinePointer) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed z-40 hidden size-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-crimson-500/10 blur-3xl lg:block"
      style={{ x, y }}
      animate={{ opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 0.2 }}
    />
  );
}
