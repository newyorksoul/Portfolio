import { Fragment } from "react";
import { skills } from "@/lib/data";
import Marquee from "@/components/motion/marquee";

export default function Stack() {
  const half = Math.ceil(skills.length / 2);
  const rows = [skills.slice(0, half), skills.slice(half)];

  return (
    <section aria-label="Tools I work with" className="overflow-hidden border-y border-line py-14 md:py-20">
      <h2 className="sr-only">Tools I work with</h2>
      <p className="sr-only">{skills.join(", ")}</p>
      {rows.map((row, r) => (
        <Marquee key={r} reverse={r === 1} duration={r === 1 ? 55 : 45} className={r === 1 ? "mt-3 md:mt-5" : undefined}>
          {row.map((skill) => (
            <Fragment key={skill}>
              <span
                aria-hidden
                className={
                  r === 1
                    ? "whitespace-nowrap px-6 font-serif text-5xl italic text-muted md:px-10 md:text-7xl"
                    : "whitespace-nowrap px-6 font-serif text-5xl md:px-10 md:text-7xl"
                }
              >
                {skill}
              </span>
              <span aria-hidden className="text-2xl text-accent md:text-3xl">
                ✦
              </span>
            </Fragment>
          ))}
        </Marquee>
      ))}
    </section>
  );
}
