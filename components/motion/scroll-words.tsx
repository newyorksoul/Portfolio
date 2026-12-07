"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { cn } from "@/lib/utils";

type Token = { word: string; em: boolean };

/** Splits text into words; words wrapped in _underscores_ render in italic serif. */
function tokenize(text: string): Token[] {
  let inEm = false;
  return text.split(/\s+/).map((raw) => {
    let word = raw;
    const opens = word.startsWith("_");
    if (opens) {
      inEm = true;
      word = word.slice(1);
    }
    const em = inEm;
    const closeIndex = word.lastIndexOf("_");
    if (closeIndex !== -1) {
      word = word.slice(0, closeIndex) + word.slice(closeIndex + 1);
      inEm = false;
    }
    return { word, em };
  });
}

function Word({
  token,
  progress,
  range,
  still,
}: {
  token: Token;
  progress: MotionValue<number>;
  range: [number, number];
  still: boolean;
}) {
  const opacity = useTransform(progress, range, still ? [1, 1] : [0.2, 1]);
  return (
    <>
      <motion.span style={{ opacity }} className={cn(token.em && "font-serif italic")}>
        {token.word}
      </motion.span>{" "}
    </>
  );
}

/** Words light up one by one as the paragraph scrolls through the viewport. */
export default function ScrollWords({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const tokens = tokenize(text);

  return (
    <p ref={ref} className={className}>
      {tokens.map((token, i) => {
        const start = i / tokens.length;
        return <Word key={i} token={token} progress={scrollYProgress} range={[start, start + 1 / tokens.length]} still={reduceMotion} />;
      })}
    </p>
  );
}
