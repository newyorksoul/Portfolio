import { projects } from "@/lib/data";
import TrackedSection from "@/components/ui/tracked-section";
import SectionLabel from "@/components/ui/section-label";
import RevealLines from "@/components/motion/reveal-lines";
import FeaturedProject from "@/components/work/featured-project";
import ProjectStack from "@/components/work/project-stack";

export default function Work() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <TrackedSection name="Work" id="work" className="relative mx-auto max-w-[90rem] scroll-mt-4 px-3 pt-24 sm:px-8 md:pt-36">
      <div className="flex flex-col gap-6 border-b border-line px-2 pb-8 sm:px-0 md:flex-row md:items-end md:justify-between">
        <div>
          <SectionLabel className="mb-5">Selected work</SectionLabel>
          <RevealLines
            lines={["Things I’ve _built_", "and shipped."]}
            className="font-serif text-[clamp(2.9rem,7vw,6.75rem)] leading-[0.92] tracking-[-0.02em]"
          />
        </div>
        <p className="max-w-xs text-sm leading-relaxed text-muted md:text-right">
          Products I designed and engineered, from a murder-mystery party game to ticketing for carnival promoters.
        </p>
      </div>

      {featured.map((project, i) => (
        <FeaturedProject key={project.slug} project={project} index={i} />
      ))}
      <ProjectStack projects={rest} startIndex={featured.length} />
    </TrackedSection>
  );
}
