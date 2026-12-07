"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { useCurrentSectionContext } from "@/context/current-section";
import type { SectionName } from "./types";

/**
 * Marks a section as current while it crosses the middle of the viewport.
 * A line test works for sections of any height, unlike a visibility ratio.
 */
export function useSectionInView<T extends HTMLElement = HTMLElement>(sectionName: SectionName) {
  const ref = useRef<T>(null);
  const { setCurrentSection, timeOfLastClick } = useCurrentSectionContext();
  const lastClick = useRef(timeOfLastClick);

  useEffect(() => {
    lastClick.current = timeOfLastClick;
  }, [timeOfLastClick]);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Ignore the sections a nav click scrolls past on its way.
        if (entry.isIntersecting && Date.now() - lastClick.current > 1000) {
          setCurrentSection(sectionName);
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [sectionName, setCurrentSection]);

  return ref;
}

export function useMediaQuery(query: string, serverValue = false) {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => serverValue,
  );
}

/**
 * Like motion's useReducedMotion, but false for the hydration render so the
 * markup always matches the server, then the real value right after.
 */
export function usePrefersReducedMotion() {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}

/** Mouse or trackpad, not touch. Hover-only effects check this. */
export function useFinePointer() {
  return useMediaQuery("(hover: hover) and (pointer: fine)");
}
