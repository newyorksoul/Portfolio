"use client";

import { motion } from "motion/react";
import { experience } from "@/lib/data";
import { easeOutExpo } from "@/lib/utils";
import TrackedSection from "@/components/ui/tracked-section";
import SectionLabel from "@/components/ui/section-label";
import RevealLines from "@/components/motion/reveal-lines";

export default function Experience() {
  return (
    <TrackedSection name="Experience" id="experience" className="mx-auto max-w-[90rem] scroll-mt-4 px-5 pt-28 sm:px-8 md:pt-40">
      <div className="grid gap-8 md:grid-cols-12">
        <div className="md:col-span-3">
          <SectionLabel>Experience</SectionLabel>
        </div>
        <div className="md:col-span-9">
          <RevealLines
            lines={["Where I’ve _been._"]}
            className="mb-12 font-serif text-[clamp(2.6rem,5.5vw,5rem)] leading-[0.95] tracking-[-0.02em]"
          />
          <ol>
            {experience.map((item, i) => (
              <motion.li
                key={item.title}
                className="group relative grid gap-3 py-8 md:grid-cols-9 md:items-baseline md:gap-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.9, ease: easeOutExpo, delay: i * 0.08 }}
              >
                {/* The rule draws itself in above each row. */}
                <motion.span
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-px origin-left bg-line"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: easeOutExpo, delay: 0.1 + i * 0.08 }}
                />
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted md:col-span-2">{item.date}</span>
                <div className="md:col-span-3">
                  <h3 className="font-serif text-3xl leading-tight transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-2">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{item.org}</p>
                </div>
                <p className="leading-relaxed text-muted md:col-span-4">{item.description}</p>
              </motion.li>
            ))}
          </ol>
          <div aria-hidden className="h-px bg-line" />
        </div>
      </div>
    </TrackedSection>
  );
}
