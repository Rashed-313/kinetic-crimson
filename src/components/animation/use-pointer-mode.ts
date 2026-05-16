"use client";

import { useEffect, useState } from "react";

export function useIsCoarsePointer() {
  const [isCoarsePointer, setIsCoarsePointer] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(pointer: coarse)");
    const syncPointerMode = () => setIsCoarsePointer(media.matches);

    syncPointerMode();
    media.addEventListener("change", syncPointerMode);

    return () => media.removeEventListener("change", syncPointerMode);
  }, []);

  return isCoarsePointer;
}
