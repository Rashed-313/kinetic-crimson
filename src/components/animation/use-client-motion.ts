"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

export function useClientMotion() {
  const prefersReducedMotion = useReducedMotion();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return isMounted && !prefersReducedMotion;
}
