"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useScroll, useTransform } from "motion/react";
import { partycide } from "@/lib/data";
import { useMediaQuery, usePrefersReducedMotion } from "@/lib/hooks";
import { PhoneFrame } from "@/components/ui/frames";
import RevealLines from "@/components/motion/reveal-lines";
import { screens } from "./screens";

function Intro() {
  return (
    <div className="max-w-md">
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-chalk/50">( How it plays )</p>
      <RevealLines
        lines={["One night, _five_", "moves."]}
        className="mt-4 font-serif text-[clamp(3rem,5.5vw,5.5rem)] leading-[0.92] tracking-[-0.02em]"
      />
      <p className="mt-6 leading-relaxed text-chalk/65">
        Everyone plays on their own phone, so the host gets to be a suspect too. Here’s a game from invitation to accusation.
      </p>
    </div>
  );
}

function Step({ i, className }: { i: number; className?: string }) {
  const step = partycide.steps[i];
  return (
    <article className={className}>
      <PhoneFrame src={screens[step.image]} alt={`Partycide screen: ${step.title}`} sizes="(min-width: 768px) 15rem, 60vw" className="w-[min(60vw,15rem)] shrink-0" />
      <div className="max-w-xs">
        <p className="font-tape text-6xl leading-none text-tape md:text-7xl">{String(i + 1).padStart(2, "0")}</p>
        <h3 className="mt-3 font-serif text-3xl leading-tight md:text-4xl">{step.title}</h3>
        <p className="mt-3 leading-relaxed text-chalk/65">{step.body}</p>
      </div>
    </article>
  );
}

/** Desktop: the section pins and the steps slide past sideways as you scroll down. */
function PinnedSteps() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const distanceMv = useMotionValue(0);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(() => -scrollYProgress.get() * distanceMv.get());

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => {
      const d = Math.max(0, el.scrollWidth - window.innerWidth);
      distanceMv.set(d);
      setDistance(d);
    };
    // Fires once on observe, then on every resize of the track.
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [distanceMv]);

  return (
    <section ref={section} className="relative" style={{ height: `calc(100svh + ${distance}px)` }}>
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <motion.div ref={track} style={{ x }} className="flex w-max items-center gap-24 px-[8vw]">
          <Intro />
          {partycide.steps.map((step, i) => (
            <Step key={step.title} i={i} className="flex shrink-0 items-center gap-10" />
          ))}
        </motion.div>
        <div className="absolute inset-x-[8vw] bottom-10 h-px bg-chalk/15">
          <motion.div className="h-full origin-left bg-tape" style={{ scaleX: scrollYProgress }} />
        </div>
      </div>
    </section>
  );
}

/** Phones and reduced motion: a swipeable row. */
function SwipeSteps() {
  return (
    <section className="py-24">
      <div className="px-5 sm:px-8">
        <Intro />
      </div>
      <ol className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-6 [scrollbar-width:none] sm:px-8" data-lenis-prevent>
        {partycide.steps.map((step, i) => (
          <li key={step.title} className="w-[78vw] max-w-sm shrink-0 snap-start">
            <Step i={i} className="flex flex-col gap-6" />
          </li>
        ))}
      </ol>
    </section>
  );
}

export default function HowItPlays() {
  const desktop = useMediaQuery("(min-width: 768px)");
  const reduceMotion = usePrefersReducedMotion();
  return desktop && !reduceMotion ? <PinnedSteps /> : <SwipeSteps />;
}
