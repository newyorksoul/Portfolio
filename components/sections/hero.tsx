"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { useLenis } from "lenis/react";
import { useSectionInView, usePrefersReducedMotion } from "@/lib/hooks";
import { useCurrentSectionContext } from "@/context/current-section";
import { site } from "@/lib/data";
import { easeOutExpo } from "@/lib/utils";
import RevealLines from "@/components/motion/reveal-lines";
import Magnetic from "@/components/motion/magnetic";
import profileLight from "@/public/images/profile.jpg";
import profileDark from "@/public/images/profile-dark.png";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, ease: easeOutExpo, delay },
});

export default function Hero() {
  const ref = useSectionInView<HTMLElement>("Home");
  const lenis = useLenis();
  const { selectSection } = useCurrentSectionContext();
  const reduceMotion = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  // The apricot / oxblood backdrop gives way to the paper colour as you leave the hero.
  const backdropOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const portraitY = useTransform(scrollYProgress, [0, 1], ["0%", reduceMotion ? "0%" : "16%"]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1, reduceMotion ? 1 : 0.9]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", reduceMotion ? "0%" : "-18%"]);

  const toContact = (e: React.MouseEvent) => {
    const target = document.querySelector<HTMLElement>("#contact");
    if (!target) return;
    e.preventDefault();
    selectSection("Contact");
    if (lenis) lenis.scrollTo(target, { offset: -8, duration: 1.6 });
    else target.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section ref={ref} id="home" className="relative isolate overflow-x-clip">
      <motion.div aria-hidden style={{ opacity: backdropOpacity }} className="pointer-events-none fixed inset-0 -z-10 bg-hero" />

      <div className="mx-auto grid min-h-[100svh] max-w-[90rem] grid-cols-1 content-end gap-6 px-5 pb-12 pt-24 sm:px-8 md:grid-cols-12 md:content-center md:items-center md:gap-8 md:pb-16 md:pt-28">
        <motion.div style={{ y: copyY }} className="relative z-10 order-2 md:order-1 md:col-span-7">
          <motion.p {...fadeUp(0.2)} className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-ink/15 bg-paper/40 px-3.5 py-1.5 text-xs text-ink backdrop-blur-sm">
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-600 opacity-60 dark:bg-emerald-400" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-600 dark:bg-emerald-400" />
            </span>
            Available for new work
          </motion.p>

          <RevealLines
            as="h1"
            trigger="mount"
            delay={0.3}
            className="font-serif text-[clamp(3.4rem,8.6vw,8.75rem)] leading-[0.9] tracking-[-0.025em] text-ink"
            lines={["Building apps", "people _gather_", "_around._"]}
          />

          <motion.p {...fadeUp(0.75)} className="mt-8 max-w-[34rem] text-base leading-relaxed text-ink/80 sm:text-lg">
            I’m Kristoff, a software engineer in New York City. I design and ship mobile and web products end to end, mostly with
            React Native, Expo, Next.js and Firebase. Most recently:{" "}
            <Link href="/work/partycide" className="font-medium text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink">
              Partycide
            </Link>
            , a live murder-mystery party game.
          </motion.p>

          <motion.div {...fadeUp(0.9)} className="mt-9 flex flex-wrap items-center gap-3">
            <Magnetic>
              <a
                href="#contact"
                onClick={toContact}
                className="group inline-flex h-12 items-center gap-3 rounded-full bg-ink px-6 text-sm font-medium text-paper transition-transform duration-300 active:scale-95"
              >
                Get in touch
                <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>
            </Magnetic>
            <a
              href={site.resume}
              download
              className="group inline-flex h-12 items-center gap-2 rounded-full border border-ink/25 px-6 text-sm text-ink transition-colors duration-300 hover:border-ink"
            >
              Résumé
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-y-0.5">
                ↓
              </span>
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="grid size-12 place-items-center rounded-full border border-ink/25 text-ink transition-colors duration-300 hover:border-ink"
            >
              <FaLinkedinIn />
            </a>
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="grid size-12 place-items-center rounded-full border border-ink/25 text-ink transition-colors duration-300 hover:border-ink"
            >
              <FaGithub />
            </a>
          </motion.div>
        </motion.div>

        <div className="relative order-1 mx-auto w-[min(86vw,28rem)] md:order-2 md:col-span-5 md:-mx-[12%] md:w-[124%] md:max-w-none">
          <motion.div style={{ y: portraitY, scale: portraitScale }} className="origin-bottom">
            <motion.div
              className="portrait-mask relative aspect-square w-full"
              initial={{ clipPath: "inset(100% 0% 0% 0%)", scale: 1.15 }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
              transition={{ duration: 1.5, ease: easeOutExpo, delay: 0.1 }}
            >
              {/* Both portraits are in the page; CSS picks one, so the swap happens inside the theme wipe. */}
              <Image
                src={profileLight}
                alt="Kristoff Borrell in a white shirt against an apricot backdrop"
                fill
                loading="eager"
                sizes="(min-width: 768px) 40vw, 78vw"
                className="object-cover dark:hidden"
              />
              <Image
                src={profileDark}
                alt="Kristoff Borrell in shadow against an oxblood backdrop"
                fill
                loading="eager"
                sizes="(min-width: 768px) 40vw, 78vw"
                className="hidden object-cover dark:block"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.div
        aria-hidden
        className="pointer-events-none absolute bottom-6 right-5 hidden items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink/70 sm:right-8 md:flex"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
      >
        Scroll
        <span className="relative block h-10 w-px overflow-hidden bg-ink/20">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_2s_var(--ease-in-out-quart)_infinite] bg-ink" />
        </span>
      </motion.div>
    </section>
  );
}
