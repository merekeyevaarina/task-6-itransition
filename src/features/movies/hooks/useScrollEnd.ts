"use client";

import { useEffect, useRef } from "react";
import { SCROLL_PRELOAD_MARGIN } from "@/config/catalog";

export function useScrollEnd(enabled: boolean, onReach: () => void) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!enabled || !element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) onReach();
      },
      { rootMargin: SCROLL_PRELOAD_MARGIN },
    );
    observer.observe(element);

    return () => observer.disconnect();
  }, [enabled, onReach]);

  return ref;
}
