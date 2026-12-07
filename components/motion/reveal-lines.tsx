"use client";

import { motion } from "motion/react";
import { easeOutExpo } from "@/lib/utils";

type RevealLinesProps = {
  /** One string per line. Wrap words in _underscores_ to set them in `emClassName`. */
  lines: string[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  emClassName?: string;
  delay?: number;
  /** "mount" plays on load (hero); "view" plays when scrolled into view. */
  trigger?: "mount" | "view";
};

function renderLine(line: string, emClassName: string) {
  return line.split(/(_[^_]+_)/).map((part, i) =>
    part.startsWith("_") && part.endsWith("_") && part.length > 2 ? (
      <span key={i} className={emClassName}>
        {part.slice(1, -1)}
      </span>
    ) : (
      part
    ),
  );
}

/** Each line rises out of its own mask, one after another. */
export default function RevealLines({
  lines,
  as = "h2",
  className,
  emClassName = "italic",
  delay = 0,
  trigger = "view",
}: RevealLinesProps) {
  const Tag = motion[as];
  const play =
    trigger === "mount"
      ? { animate: "shown" }
      : { whileInView: "shown", viewport: { once: true, margin: "-10% 0px" } };

  return (
    <Tag className={className} initial="hidden" {...play}>
      {lines.map((line, i) => (
        // Padding keeps descenders and italic overhang from being clipped by the mask.
        <span key={i} className="mb-[-0.14em] block overflow-hidden pr-[0.12em] pb-[0.14em]">
          <motion.span
            className="block will-change-transform"
            variants={{ hidden: { y: "115%" }, shown: { y: "0%" } }}
            transition={{ duration: 1.1, ease: easeOutExpo, delay: delay + i * 0.09 }}
          >
            {renderLine(line, emClassName)}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
