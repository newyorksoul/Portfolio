"use client";

import Image from "next/image";
import { motion, useSpring } from "motion/react";
import { partycide } from "@/lib/data";
import { useFinePointer } from "@/lib/hooks";
import { easeOutExpo } from "@/lib/utils";
import RevealLines from "@/components/motion/reveal-lines";
import { covers } from "./screens";

type Mystery = (typeof partycide.mysteries)[number];

function MysteryCard({ mystery, i }: { mystery: Mystery; i: number }) {
  const fine = useFinePointer();
  const rotateX = useSpring(0, { stiffness: 200, damping: 20 });
  const rotateY = useSpring(0, { stiffness: 200, damping: 20 });

  return (
    <motion.article
      className="group relative overflow-hidden rounded-[1.75rem] bg-white/[0.04] ring-1 ring-chalk/10"
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: 1, ease: easeOutExpo, delay: (i % 3) * 0.08 }}
      onPointerMove={(e) => {
        if (!fine) return;
        const rect = e.currentTarget.getBoundingClientRect();
        rotateY.set(((e.clientX - rect.left) / rect.width - 0.5) * 8);
        rotateX.set(-((e.clientY - rect.top) / rect.height - 0.5) * 8);
      }}
      onPointerLeave={() => {
        rotateX.set(0);
        rotateY.set(0);
      }}
    >
      <div className="relative aspect-[900/502] overflow-hidden">
        <Image
          src={covers[mystery.slug]}
          alt={`${mystery.title} cover art`}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
          className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-out-expo)] group-hover:scale-[1.06]"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-crime/80 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-crime/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-chalk backdrop-blur">
          Case {String(i + 1).padStart(3, "0")}
        </span>
      </div>
      <div className="p-6">
        <h3 className="font-serif text-3xl leading-tight">{mystery.title}</h3>
        <p className="mt-1 text-chalk/55">{mystery.setting}</p>
        <dl className="mt-5 grid grid-cols-3 gap-3 border-t border-chalk/10 pt-4 font-mono text-[11px] uppercase tracking-wider">
          <div>
            <dt className="text-chalk/40">Players</dt>
            <dd className="mt-1">{mystery.players}</dd>
          </div>
          <div>
            <dt className="text-chalk/40">Rounds</dt>
            <dd className="mt-1">{mystery.rounds}</dd>
          </div>
          <div>
            <dt className="text-chalk/40">Difficulty</dt>
            <dd className="mt-1">{mystery.difficulty}</dd>
          </div>
        </dl>
      </div>
    </motion.article>
  );
}

export default function Mysteries() {
  return (
    <section className="mx-auto max-w-[90rem] px-5 py-28 sm:px-8 md:py-40">
      <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-chalk/50">( The cases )</p>
          <RevealLines
            lines={["Five mysteries, _so far._"]}
            className="mt-4 font-serif text-[clamp(2.75rem,6vw,5.75rem)] leading-[0.92] tracking-[-0.02em]"
          />
        </div>
        <p className="max-w-sm text-chalk/60 md:text-right">
          Each one is a full story with its own cast, branching plot, and an illustrated, narrated opening and ending.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {partycide.mysteries.map((mystery, i) => (
          <MysteryCard key={mystery.slug} mystery={mystery} i={i} />
        ))}
        <a
          href="https://play.partycide.com"
          target="_blank"
          rel="noreferrer"
          className="group flex min-h-72 flex-col justify-between rounded-[1.75rem] bg-tape p-7 text-crime transition-transform duration-500 ease-[var(--ease-out-expo)] hover:-rotate-1"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.2em]">Tonight’s plans</span>
          <span>
            <span className="block font-tape text-6xl uppercase leading-[0.9]">Host a mystery</span>
            <span className="mt-3 inline-flex items-center gap-2 text-sm">
              play.partycide.com
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </span>
          </span>
        </a>
      </div>
    </section>
  );
}
