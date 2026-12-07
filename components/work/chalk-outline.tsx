"use client";

import { useEffect, useRef } from "react";
import { animate, motion, useInView, useMotionTemplate, useMotionValue, useTransform } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { cn } from "@/lib/utils";

/**
 * Partycide's chalk outline, found in the dark: a flashlight beam sweeps
 * across a faint outline, then the light comes up on the whole thing.
 */
export default function ChalkOutline({ className, delay = 0.2 }: { className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const reduceMotion = usePrefersReducedMotion();
  const progress = useMotionValue(0);

  const x = useTransform(progress, [0, 0.6, 1], [-15, 105, 50]);
  const y = useTransform(progress, [0, 0.6, 1], [15, 85, 50]);
  const radius = useTransform(progress, [0, 0.7, 1], [16, 22, 140]);
  const edge = useTransform(radius, (r) => r + 22);
  const beam = useMotionTemplate`radial-gradient(circle at ${x}% ${y}%, #000 ${radius}%, transparent ${edge}%)`;

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      progress.set(1);
      return;
    }
    const controls = animate(progress, 1, { duration: 2.4, delay, ease: [0.45, 0, 0.2, 1] });
    return () => controls.stop();
  }, [inView, reduceMotion, delay, progress]);

  return (
    <div ref={ref} role="img" aria-label="Chalk body outline, the Partycide logo" className={cn("chalk-shape relative aspect-square bg-chalk/10", className)}>
      <motion.div aria-hidden className="absolute inset-0 bg-chalk" style={{ maskImage: beam, WebkitMaskImage: beam }} />
    </div>
  );
}
