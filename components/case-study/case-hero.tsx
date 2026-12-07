"use client";

import { motion } from "motion/react";
import type { Project } from "@/lib/types";
import { partycide } from "@/lib/data";
import { easeOutExpo } from "@/lib/utils";
import RevealLines from "@/components/motion/reveal-lines";
import ChalkOutline from "@/components/work/chalk-outline";
import PoliceTape from "@/components/work/police-tape";
import PlatformLinks from "@/components/ui/platform-links";

export default function CaseHero({ project }: { project: Project }) {
  const meta = [
    { label: "Role", value: "Founder, design & engineering" },
    { label: "Studio", value: "Isle Byte LLC" },
    { label: "Platforms", value: "iOS, Android & web" },
    { label: "Year", value: project.year },
  ];

  return (
    <section className="relative isolate overflow-hidden px-5 pb-14 pt-36 sm:px-8 md:pb-20 md:pt-44">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(55%_45%_at_75%_35%,rgb(239_233_221/0.08),transparent_70%)]" />

      <motion.div
        className="pointer-events-none absolute -left-12 -right-12 top-24 z-20 -rotate-[5deg] md:top-28"
        initial={{ x: "-110%" }}
        animate={{ x: "0%" }}
        transition={{ duration: 1.2, ease: easeOutExpo, delay: 0.1 }}
      >
        <PoliceTape text="Crime scene ✕ Do not cross ✕" duration={36} />
      </motion.div>

      <div className="mx-auto grid w-full max-w-[90rem] gap-10 pt-16 md:grid-cols-12 md:items-end md:pt-20">
        <div className="md:col-span-8">
          <motion.p
            className="font-mono text-[11px] uppercase tracking-[0.2em] text-chalk/55"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Case file №001 · Case study
          </motion.p>
          <RevealLines
            as="h1"
            trigger="mount"
            delay={0.25}
            lines={[project.title]}
            className="mt-4 font-tape text-[clamp(5.5rem,19vw,17rem)] uppercase leading-[0.8] tracking-[0.01em]"
          />
          <motion.p
            className="mt-6 max-w-3xl font-serif text-3xl italic leading-tight text-chalk md:text-5xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: easeOutExpo, delay: 0.7 }}
          >
            {partycide.tagline}
          </motion.p>
        </div>
        <div className="flex md:col-span-4 md:justify-end">
          <ChalkOutline className="w-44 sm:w-56 md:w-full md:max-w-[22rem]" delay={0.8} />
        </div>
      </div>

      <motion.div
        className="mx-auto mt-14 w-full max-w-[90rem] md:mt-20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: easeOutExpo, delay: 0.9 }}
      >
        <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-chalk/15 pt-6 md:grid-cols-4">
          {meta.map((m) => (
            <div key={m.label}>
              <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-chalk/45">{m.label}</dt>
              <dd className="mt-2 text-chalk">{m.value}</dd>
            </div>
          ))}
        </dl>
        <PlatformLinks links={project.links} className="mt-10 text-chalk" />
      </motion.div>
    </section>
  );
}
