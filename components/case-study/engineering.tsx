import { partycide } from "@/lib/data";
import Reveal from "@/components/motion/reveal";
import RevealLines from "@/components/motion/reveal-lines";
import Marquee from "@/components/motion/marquee";

export default function Engineering() {
  return (
    <section className="border-t border-chalk/10 py-28 md:py-40">
      <div className="mx-auto grid max-w-[90rem] gap-12 px-5 sm:px-8 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="md:sticky md:top-28">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-chalk/50">( Engineering )</p>
            <RevealLines
              lines={["Under the _hood._"]}
              className="mt-4 font-serif text-[clamp(2.75rem,5vw,5rem)] leading-[0.92] tracking-[-0.02em]"
            />
            <p className="mt-6 max-w-sm leading-relaxed text-chalk/60">
              Partycide is a real-time multiplayer game in a party costume. These are the problems that took the most care.
            </p>
          </div>
        </div>

        <ol className="md:col-span-8">
          {partycide.engineering.map((item, i) => (
            <Reveal key={item.title} delay={0.05} className="grid gap-3 border-t border-chalk/10 py-8 sm:grid-cols-[3.5rem_1fr] sm:gap-4">
              <span className="pt-2 font-mono text-xs text-tape">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3 className="font-serif text-3xl leading-tight">{item.title}</h3>
                <p className="mt-3 max-w-2xl leading-relaxed text-chalk/65">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>

      <div className="mt-20">
        <p className="sr-only">Stack: {partycide.stack.join(", ")}</p>
        <Marquee duration={50}>
          {partycide.stack.map((tool) => (
            <span key={tool} aria-hidden className="flex items-center whitespace-nowrap">
              <span className="px-6 font-tape text-5xl uppercase tracking-wide text-chalk/90 md:px-9 md:text-7xl">{tool}</span>
              <span className="text-2xl text-tape">✕</span>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
