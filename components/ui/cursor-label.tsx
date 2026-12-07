"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";
import { useFinePointer } from "@/lib/hooks";

/**
 * A pill that trails the cursor over anything marked data-cursor="Label".
 * One window listener for the whole page; mouse and trackpad only.
 */
export default function CursorLabel() {
  const fine = useFinePointer();
  const [label, setLabel] = useState<string | null>(null);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 500, damping: 40, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 500, damping: 40, mass: 0.5 });

  useEffect(() => {
    if (!fine) return;
    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const target = (e.target as Element | null)?.closest?.("[data-cursor]");
      // Real links inside a card keep the normal cursor.
      const overControl = (e.target as Element | null)?.closest?.("[data-cursor-ignore]");
      setLabel(target && !overControl ? target.getAttribute("data-cursor") : null);
    };
    const onLeave = () => setLabel(null);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [fine, x, y]);

  if (!fine) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[70]"
      style={{ x: springX, y: springY }}
    >
      <AnimatePresence>
        {label && (
          <motion.div
            key="label"
            className="-translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-[#efe9dd] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#0a0a0b] shadow-[0_8px_30px_rgb(0_0_0/0.25)]"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 28 }}
          >
            {label}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
