"use client";

import { ReactLenis } from "lenis/react";
import { MotionConfig } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/hooks";
import CurrentSectionContextProvider from "@/context/current-section";

export default function Providers({ children }: { children: React.ReactNode }) {
  const reduceMotion = usePrefersReducedMotion();

  return (
    <MotionConfig reducedMotion="user">
      <ReactLenis root options={{ lerp: 0.11, smoothWheel: !reduceMotion, anchors: false }}>
        <CurrentSectionContextProvider>{children}</CurrentSectionContextProvider>
      </ReactLenis>
    </MotionConfig>
  );
}
