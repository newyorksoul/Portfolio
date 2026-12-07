import { site } from "@/lib/data";
import RevealLines from "@/components/motion/reveal-lines";
import Clock from "./clock";
import BackToTop from "./back-to-top";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-line bg-paper">
      <div className="mx-auto max-w-[90rem] px-5 pb-6 pt-16 sm:px-8">
        <div className="grid gap-10 text-sm sm:grid-cols-3">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-muted">Local time</p>
            <p className="text-ink">
              <Clock /> in New York
            </p>
          </div>
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-muted">Elsewhere</p>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-ink">
              <li>
                <a className="hover:text-accent" href={site.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn ↗
                </a>
              </li>
              <li>
                <a className="hover:text-accent" href={site.github} target="_blank" rel="noreferrer">
                  GitHub ↗
                </a>
              </li>
              <li>
                <a className="hover:text-accent" href={`mailto:${site.email}`}>
                  Email ↗
                </a>
              </li>
            </ul>
          </div>
          <div className="sm:text-right">
            <BackToTop />
          </div>
        </div>

        <RevealLines
          as="p"
          lines={["Kristoff _Borrell_"]}
          emClassName="italic text-accent"
          className="mt-20 select-none whitespace-nowrap font-serif text-[18.5vw] leading-[0.85] tracking-[-0.035em] text-ink min-[90rem]:text-[16.6rem]"
        />

        <div className="mt-8 flex flex-col justify-between gap-2 font-mono text-xs text-muted sm:flex-row">
          <span>
            © {year} {site.name}
          </span>
          <span>Isle Byte LLC · New York City</span>
        </div>
      </div>
    </footer>
  );
}
