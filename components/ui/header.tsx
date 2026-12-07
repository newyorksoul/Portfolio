"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useLenis } from "lenis/react";
import { links, site } from "@/lib/data";
import { useCurrentSectionContext } from "@/context/current-section";
import type { SectionName } from "@/lib/types";
import { cn, easeOutExpo } from "@/lib/utils";
import ThemeToggle from "./theme-toggle";

export default function Header() {
  const pathname = usePathname();
  const lenis = useLenis();
  const { currentSection, selectSection } = useCurrentSectionContext();
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollY } = useScroll();

  // Get out of the way while reading down; come back as soon as you scroll up.
  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    setHidden(y > previous && y > 240);
  });

  const setMenu = (open: boolean) => {
    setMenuOpen(open);
    if (open) lenis?.stop();
    else lenis?.start();
  };

  /** On the home page, glide to the section; elsewhere, let the link navigate. */
  const goTo = (e: React.MouseEvent, hash: string, name: SectionName) => {
    setMenu(false);
    if (pathname !== "/") return;
    e.preventDefault();
    selectSection(name);
    const target = document.querySelector<HTMLElement>(hash);
    if (!target) return;
    if (lenis) lenis.scrollTo(target, { offset: -8, duration: 1.4 });
    else target.scrollIntoView({ behavior: "smooth" });
    history.replaceState(null, "", hash);
  };

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        initial={{ y: "-120%" }}
        animate={{ y: hidden && !menuOpen ? "-120%" : "0%" }}
        transition={{ duration: 0.7, ease: easeOutExpo }}
      >
        <div className="mx-auto flex max-w-[90rem] items-center justify-between gap-4 px-4 py-4 sm:px-8 sm:py-5">
          <Link
            href="/"
            onClick={(e) => {
              setMenu(false);
              if (pathname === "/") {
                e.preventDefault();
                selectSection("Home");
                if (lenis) lenis.scrollTo(0, { duration: 1.4 });
                else window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className="rounded-full border border-line bg-paper/70 px-4 py-2 font-serif text-xl leading-none tracking-tight text-ink backdrop-blur-md transition-colors hover:bg-paper"
          >
            Kristoff<span className="italic text-accent">B.</span>
            <span className="sr-only"> ({site.name}, home)</span>
          </Link>

          <nav aria-label="Sections" className="hidden md:block">
            <ul className="flex items-center gap-1 rounded-full border border-line bg-paper/70 p-1 backdrop-blur-md">
              {links.map((link) => {
                const active = pathname === "/" && currentSection === link.name;
                return (
                  <li key={link.hash} className="relative">
                    <Link
                      href={`/${link.hash}`}
                      onClick={(e) => goTo(e, link.hash, link.name)}
                      aria-current={active ? "true" : undefined}
                      className={cn(
                        "relative z-10 block rounded-full px-4 py-2 text-sm transition-colors duration-300",
                        active ? "text-paper" : "text-muted hover:text-ink",
                      )}
                    >
                      {link.name}
                    </Link>
                    {active && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full bg-ink"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href="/#contact"
              onClick={(e) => goTo(e, "#contact", "Contact")}
              className="hidden rounded-full bg-accent px-5 py-3 text-sm font-medium text-accent-ink transition-transform duration-300 hover:scale-[1.04] active:scale-95 md:inline-flex"
            >
              Let’s talk
            </Link>
            <button
              type="button"
              className="relative grid size-11 place-items-center rounded-full border border-line bg-paper/70 text-ink backdrop-blur-md md:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenu(!menuOpen)}
            >
              <span
                className={cn(
                  "absolute h-px w-5 bg-current transition-transform duration-500 ease-[var(--ease-out-expo)]",
                  menuOpen ? "rotate-45" : "-translate-y-1",
                )}
              />
              <span
                className={cn(
                  "absolute h-px w-5 bg-current transition-transform duration-500 ease-[var(--ease-out-expo)]",
                  menuOpen ? "-rotate-45" : "translate-y-1",
                )}
              />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col justify-between bg-paper px-6 pb-10 pt-28 md:hidden"
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <nav aria-label="Sections">
              <ul className="space-y-1">
                {links.map((link, i) => (
                  <li key={link.hash} className="overflow-hidden">
                    <motion.div
                      initial={{ y: "110%" }}
                      animate={{ y: "0%" }}
                      transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.15 + i * 0.06 }}
                    >
                      <Link
                        href={`/${link.hash}`}
                        onClick={(e) => goTo(e, link.hash, link.name)}
                        className="flex items-baseline gap-4 font-serif text-6xl leading-tight text-ink"
                      >
                        <span className="font-mono text-xs text-muted">0{i + 1}</span>
                        {link.name}
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
            </nav>
            <motion.div
              className="space-y-2 text-sm text-muted"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.45 } }}
            >
              <a className="block text-lg text-ink" href={`mailto:${site.email}`}>
                {site.email}
              </a>
              <div className="flex gap-5">
                <a href={site.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn ↗
                </a>
                <a href={site.github} target="_blank" rel="noreferrer">
                  GitHub ↗
                </a>
                <a href={site.resume} download>
                  Résumé ↓
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
