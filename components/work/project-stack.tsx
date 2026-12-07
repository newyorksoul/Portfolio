"use client";

import { useRef } from "react";
import Image, { type StaticImageData } from "next/image";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import type { Project } from "@/lib/types";
import { useMediaQuery, usePrefersReducedMotion } from "@/lib/hooks";
import PlatformLinks from "@/components/ui/platform-links";
import { BrowserFrame, CardFrame, PhoneFrame } from "@/components/ui/frames";
import { easeOutExpo } from "@/lib/utils";

/**
 * Cards pin one after another; each one settles back and dims a little as
 * the next slides over it. Plain scrolling list on phones.
 */
export default function ProjectStack({ projects, startIndex }: { projects: Project[]; startIndex: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const desktop = useMediaQuery("(min-width: 768px)");
  const reduceMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const stack = desktop && !reduceMotion;

  return (
    <div ref={ref} className="relative mt-6 md:mt-0">
      {projects.map((project, i) => (
        <StackCard
          key={project.slug}
          project={project}
          number={startIndex + i + 1}
          i={i}
          total={projects.length}
          progress={scrollYProgress}
          stack={stack}
        />
      ))}
    </div>
  );
}

function StackCard({
  project,
  number,
  i,
  total,
  progress,
  stack,
}: {
  project: Project;
  number: number;
  i: number;
  total: number;
  progress: MotionValue<number>;
  stack: boolean;
}) {
  const settle = (total - 1 - i) * 0.05;
  const scale = useTransform(progress, [i / total, 1], [1, stack ? 1 - settle : 1]);
  const shade = useTransform(progress, [i / total, 1], [0, stack ? settle * 3 : 0]);
  const { palette } = project;

  return (
    <div className="py-3 md:sticky md:top-0 md:flex md:h-[100svh] md:items-center md:py-0">
      <motion.article
        style={{
          scale,
          backgroundColor: palette.bg,
          color: palette.fg,
          top: stack ? `calc(${i * 1.75}rem - 2vh)` : 0,
        }}
        className="relative w-full origin-top overflow-hidden rounded-[2rem] md:h-[min(80svh,46rem)] md:rounded-[2.75rem]"
      >
        <div className="grid h-full md:grid-cols-12">
          <div className="flex flex-col p-7 sm:p-10 md:col-span-5 md:p-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: palette.muted }}>
              {String(number).padStart(2, "0")} — {project.year} · {project.role}
            </p>
            <h3 className="mt-5 font-serif text-[clamp(2.75rem,5.4vw,5.25rem)] leading-[0.92] tracking-[-0.02em]">{project.title}</h3>
            <p className="mt-3 font-serif text-xl italic leading-snug sm:text-2xl" style={{ color: palette.accent }}>
              {project.tagline}
            </p>

            <p className="mt-6 max-w-md text-[15px] leading-relaxed" style={{ color: palette.muted }}>
              {project.description}
            </p>

            <div className="mt-8 md:mt-auto">
              <ul className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-wider"
                    style={{ borderColor: `color-mix(in srgb, ${palette.fg} 18%, transparent)`, color: palette.muted }}
                  >
                    {tag}
                  </li>
                ))}
              </ul>
              <PlatformLinks links={project.links} className="mt-7" />
            </div>
          </div>

          <div
            className="relative flex items-center justify-center overflow-hidden px-6 pb-8 pt-2 sm:px-10 md:col-span-7 md:p-10"
            style={{
              background: `radial-gradient(80% 70% at 60% 55%, color-mix(in srgb, ${palette.accent} 28%, transparent), transparent 70%)`,
            }}
          >
            <ProjectVisual project={project} />
          </div>
        </div>

        <motion.div aria-hidden className="pointer-events-none absolute inset-0 bg-black" style={{ opacity: shade }} />
      </motion.article>
    </div>
  );
}

function ProjectVisual({ project }: { project: Project }) {
  const sizes = "(min-width: 768px) 40vw, 90vw";
  switch (project.frame) {
    case "phone":
      return <PhoneFrame src={project.image} alt={project.imageAlt} sizes="(min-width: 768px) 18vw, 50vw" className="w-[52%] max-w-[17rem] md:h-[88%] md:w-auto md:max-w-none" />;
    case "phones":
      return <PhoneCascade screens={[project.image, ...(project.screens ?? [])]} label={project.imageAlt} />;
    case "browser": {
      const web = project.links.find((l) => l.kind === "web");
      return (
        <BrowserFrame
          src={project.image}
          alt={project.imageAlt}
          url={web && "href" in web ? web.href.replace(/^https?:\/\//, "") : project.slug}
          sizes={sizes}
          className="w-full max-w-[40rem] md:rotate-[-1.5deg]"
        />
      );
    }
    case "card":
      return <CardFrame src={project.image} alt={project.imageAlt} sizes={sizes} className="w-[78%] max-w-[26rem] md:h-[86%] md:w-auto md:max-w-none" />;
    default:
      return <Image src={project.image} alt={project.imageAlt} sizes={sizes} className="h-auto w-2/3" />;
  }
}

/** Matches PhoneFrame's aspect ratio. */
const PHONE_ASPECT = 720 / 1564;

/**
 * Screens stepped left to right and down, each overlapping the one before,
 * so the set reads as a flow. They rise in one after another when the card
 * arrives.
 */
function PhoneCascade({ screens, label }: { screens: StaticImageData[]; label: string }) {
  const width = 0.345; // each phone, as a share of the cascade’s width; neighbors overlap only at the bezel
  const stepX = screens.length > 1 ? (1 - width) / (screens.length - 1) : 0;
  const stepY = 0.06; // vertical step, as a share of the cascade's width
  const heightRatio = width / PHONE_ASPECT + stepY * (screens.length - 1);

  return (
    <motion.div
      role="img"
      aria-label={label}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.35 }}
      className="relative w-full max-w-[42rem] md:h-[88%] md:w-auto md:max-w-full"
      style={{ aspectRatio: `1 / ${heightRatio}` }}
    >
      {screens.map((src, i) => (
        <motion.div
          key={src.src}
          variants={{
            hidden: { opacity: 0, y: 48 },
            shown: { opacity: 1, y: 0, transition: { duration: 1, delay: 0.1 + i * 0.12, ease: easeOutExpo } },
          }}
          className="absolute"
          style={{
            width: `${width * 100}%`,
            left: `${i * stepX * 100}%`,
            top: `${((i * stepY) / heightRatio) * 100}%`,
            zIndex: i,
          }}
        >
          <PhoneFrame src={src} alt="" sizes="(min-width: 768px) 15vw, 34vw" />
        </motion.div>
      ))}
    </motion.div>
  );
}
