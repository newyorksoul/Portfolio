import TrackedSection from "@/components/ui/tracked-section";
import SectionLabel from "@/components/ui/section-label";
import ScrollWords from "@/components/motion/scroll-words";
import Reveal from "@/components/motion/reveal";

const facts = [
  { label: "Building since", value: "2019" },
  { label: "Shipping to", value: "iOS, Android & web" },
  { label: "Based in", value: "New York City" },
];

export default function About() {
  return (
    <TrackedSection name="About" id="about" className="mx-auto max-w-[90rem] scroll-mt-4 px-5 py-28 sm:px-8 md:py-44">
      <div className="grid gap-8 md:grid-cols-12">
        <div className="md:col-span-3">
          <SectionLabel>About</SectionLabel>
        </div>
        <div className="md:col-span-9">
          <ScrollWords
            className="font-serif text-[clamp(1.85rem,3.7vw,3.5rem)] leading-[1.1] tracking-[-0.01em]"
            text="I’m a self-taught engineer with a background in psychology and business, so I care as much about how software _feels_ as how it’s built. I work across the whole stack, from React Native and Expo to Next.js, Node.js, Firebase and GraphQL, and I like taking a product from a blank page all the way to the _App Store._"
          />

          <Reveal className="mt-16 grid gap-8 border-t border-line pt-8 sm:grid-cols-3">
            {facts.map((fact) => (
              <div key={fact.label}>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">{fact.label}</p>
                <p className="mt-2 font-serif text-3xl">{fact.value}</p>
              </div>
            ))}
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-12 max-w-xl leading-relaxed text-muted">
              Outside of programming I swim, travel, and go deep on music, history, art and where AI is heading, usually with a pet
              nearby. I’m looking for a full-time role where I can keep doing this kind of work on ambitious products.
            </p>
          </Reveal>
        </div>
      </div>
    </TrackedSection>
  );
}
