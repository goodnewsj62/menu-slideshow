"use client";

import { useEffect, useState } from "react";

export const MENU_IMAGE_BREAKPOINT = 768;

export function useShowMenuImages(): boolean {
  const [showImages, setShowImages] = useState(() => {
    if (typeof window === "undefined") {
      return false;
    }

    return window.matchMedia(`(min-width: ${MENU_IMAGE_BREAKPOINT}px)`).matches;
  });

  useEffect(() => {
    const media = window.matchMedia(`(min-width: ${MENU_IMAGE_BREAKPOINT}px)`);
    const onChange = () => setShowImages(media.matches);

    onChange();
    media.addEventListener("change", onChange);

    return () => media.removeEventListener("change", onChange);
  }, []);

  return showImages;
}
