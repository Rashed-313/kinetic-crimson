"use client";

import Lenis from "lenis";
import { ReactNode, useEffect } from "react";

type SmoothScrollProviderProps = {
  children: ReactNode;
};

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarsePointer = window.matchMedia("(pointer: coarse)");
    let lenis: Lenis | null = null;
    let frame = 0;

    function destroyLenis() {
      if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }

      lenis?.destroy();
      lenis = null;
    }

    function raf(time: number) {
      lenis?.raf(time);
      frame = requestAnimationFrame(raf);
    }

    function createLenis() {
      destroyLenis();

      if (reducedMotion.matches || coarsePointer.matches) {
        return;
      }

      lenis = new Lenis({
        anchors: {
          offset: -80,
        },
        lerp: 0.085,
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 0.9,
      });

      lenis.on("scroll", () => {
        window.dispatchEvent(new Event("scroll"));
      });

      frame = requestAnimationFrame(raf);
    }

    createLenis();
    reducedMotion.addEventListener("change", createLenis);
    coarsePointer.addEventListener("change", createLenis);

    return () => {
      reducedMotion.removeEventListener("change", createLenis);
      coarsePointer.removeEventListener("change", createLenis);
      destroyLenis();
    };
  }, []);

  return children;
}
