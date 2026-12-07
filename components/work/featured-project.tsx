"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/hooks";
import type { Project } from "@/lib/types";
import { PhoneFrame } from "@/components/ui/frames";
import PlatformLinks from "@/components/ui/platform-links";
import ChalkOutline from "./chalk-outline";
import PoliceTape from "./police-tape";
import { easeOutExpo } from "@/lib/utils";
import killvite from "@/public/images/partycide/screens/killvite.webp";
import role from "@/public/images/partycide/screens/role.webp";
import clues from "@/public/images/partycide/screens/clues.webp";

export default function FeaturedProject({ project, index }: { project: Project; index: number }) {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const drift = (distance: number) => (reduceMotion ? 0 : distance);
  const yBack = useTransform(scrollYProgress, [0, 1], [drift(60), drift(-60)]);
  const yFront = useTransform(scrollYProgress, [0, 1], [drift(140), drift(-140)]);
  const ySide = useTransform(scrollYProgress, [0, 1], [drift(20), drift(-90)]);

  return (
    <motion.article
      ref={ref}
      data-cursor="Open the case file"
      className="relative mt-10 overflow-hidden rounded-[2rem] bg-crime text-chalk ring-1 ring-black/5 md:mt-14 md:rounded-[2.75rem] dark:ring-chalk/10"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 1.1, ease: easeOutExpo }}
    >
      {/* The whole card opens the case study; real links inside sit above this. */}
      <Link href={`/work/${project.slug}`} className="absolute inset-0 z-10" aria-label={`${project.title} case study`} />

      <div className="pointer-events-none absolute -left-8 -right-8 top-6 rotate-[-2.5deg] sm:top-8">
        <PoliceTape />
      </div>

      <div className="relative grid gap-8 px-6 pb-8 pt-28 sm:px-10 md:grid-cols-12 md:gap-6 md:px-14 md:pb-14 md:pt-36">
        <div className="flex flex-col md:col-span-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-chalk/60">
            {String(index + 1).padStart(2, "0")} — Featured · {project.year} · {project.role}
          </p>

          <div className="mt-6 flex items-center gap-4 sm:gap-6">
            <ChalkOutline className="w-16 shrink-0 sm:w-24 md:w-28" />
            <h3 className="font-tape text-[clamp(3.75rem,8vw,8rem)] uppercase leading-[0.82] tracking-[0.02em]">{project.title}</h3>
          </div>

          <p className="mt-6 font-serif text-2xl italic leading-snug text-chalk sm:text-3xl">Everyone’s invited. Not everyone’s leaving.</p>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-chalk/70 sm:text-base">{project.description}</p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li key={tag} className="rounded-full border border-chalk/15 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-chalk/70">
                {tag}
              </li>
            ))}
          </ul>

          <PlatformLinks links={project.links} className="relative z-20 mt-8 text-chalk" />
        </div>

        <div className="relative h-[24rem] sm:h-[30rem] md:col-span-6 md:h-auto md:min-h-[38rem]" aria-hidden>
          <motion.div style={{ y: ySide }} className="absolute left-[2%] top-[14%] w-[34%] -rotate-6 opacity-80">
            <PhoneFrame src={killvite} alt="" sizes="(min-width: 768px) 14vw, 30vw" />
          </motion.div>
          <motion.div style={{ y: yFront }} className="absolute left-1/2 top-[4%] z-10 w-[40%] -translate-x-1/2">
            <PhoneFrame src={role} alt="" sizes="(min-width: 768px) 17vw, 36vw" />
          </motion.div>
          <motion.div style={{ y: yBack }} className="absolute right-[2%] top-[20%] w-[34%] rotate-6 opacity-80">
            <PhoneFrame src={clues} alt="" sizes="(min-width: 768px) 14vw, 30vw" />
          </motion.div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-crime to-transparent" />
        </div>
      </div>

      <div className="relative flex items-center justify-end gap-4 border-t border-chalk/10 px-6 py-4 font-mono sm:justify-between text-[11px] uppercase tracking-[0.2em] sm:px-10 md:px-14">
        <span className="hidden text-chalk/50 sm:inline">Case file №001</span>
        <span className="text-tape">Read the case study →</span>
      </div>
    </motion.article>
  );
}
