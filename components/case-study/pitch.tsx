import { partycide } from "@/lib/data";
import ScrollWords from "@/components/motion/scroll-words";
import Reveal from "@/components/motion/reveal";

export default function Pitch() {
  return (
    <section className="mx-auto max-w-[90rem] border-t border-chalk/10 px-5 py-28 sm:px-8 md:py-40">
      <div className="grid gap-8 md:grid-cols-12">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-chalk/50 md:col-span-3">( The pitch )</p>
        <div className="md:col-span-9">
          <ScrollWords text={partycide.pitch} className="font-serif text-[clamp(1.85rem,3.6vw,3.4rem)] leading-[1.1] tracking-[-0.01em]" />

          <div className="mt-20 grid gap-px overflow-hidden rounded-[1.75rem] bg-chalk/10 sm:grid-cols-2">
            {partycide.why.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06} className="bg-crime p-7 md:p-9">
                <p className="font-tape text-4xl leading-none text-tape">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-4 font-serif text-2xl md:text-3xl">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-chalk/60">{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
