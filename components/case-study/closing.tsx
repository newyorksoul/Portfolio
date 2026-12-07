import Link from "next/link";
import type { Project } from "@/lib/types";
import RevealLines from "@/components/motion/reveal-lines";
import PlatformLinks from "@/components/ui/platform-links";
import ChalkOutline from "@/components/work/chalk-outline";

export default function Closing({ project }: { project: Project }) {
  return (
    <section className="relative overflow-hidden border-t border-chalk/10 px-5 pb-24 pt-28 sm:px-8 md:pb-32 md:pt-40">
      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        <ChalkOutline className="w-24 md:w-32" />
        <RevealLines
          lines={["The party’s", "_to die for._"]}
          className="mt-10 font-serif text-[clamp(3.5rem,10vw,9rem)] leading-[0.88] tracking-[-0.03em]"
        />
        <p className="mt-6 max-w-md text-chalk/60">Free to download. Guests never pay.</p>
        <PlatformLinks links={project.links} className="mt-10 justify-center text-chalk" />
        <Link
          href="/#work"
          className="group mt-20 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-chalk/60 transition-colors hover:text-chalk"
        >
          <span aria-hidden className="transition-transform duration-300 group-hover:-translate-x-1">
            ←
          </span>
          Back to all work
        </Link>
      </div>
    </section>
  );
}
