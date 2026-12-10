"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

export function useMediaQuery(query, serverValue = false) {
  return useSyncExternalStore(
    (callback) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", callback);
      return () => list.removeEventListener("change", callback);
    },
    () => window.matchMedia(query).matches,
    () => serverValue,
  );
}

export const useReducedMotion = () => useMediaQuery("(prefers-reduced-motion: reduce)", true);
export const useIsMobile = () => useMediaQuery("(max-width: 767px)");

// Mounts a canvas only while its container is near the viewport, so the page
// never holds more WebGL contexts than it needs.
export function useInView({ rootMargin = "150px", initialVisible = false } = {}) {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(initialVisible);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setIsInView(entry.isIntersecting), { rootMargin });
    observer.observe(element);
    return () => observer.disconnect();
  }, [rootMargin]);

  return { ref, isInView };
}
