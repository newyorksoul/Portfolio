import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/lib/data";
import CaseHero from "@/components/case-study/case-hero";
import Pitch from "@/components/case-study/pitch";
import HowItPlays from "@/components/case-study/how-it-plays";
import Mysteries from "@/components/case-study/mysteries";
import Engineering from "@/components/case-study/engineering";
import Closing from "@/components/case-study/closing";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.filter((p) => p.caseStudy).map((p) => ({ slug: p.slug }));
}

const findProject = (slug: string) => projects.find((p) => p.slug === slug && p.caseStudy);

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) return {};
  const title = `${project.title}: case study`;
  return {
    title,
    description: project.description,
    alternates: { canonical: `/work/${slug}` },
    openGraph: { type: "article", url: `/work/${slug}`, title, description: project.tagline },
  };
}

export default async function CaseStudyPage({ params }: Params) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) notFound();

  // Only Partycide has a case study so far; its sections are written for it.
  return (
    <main className="bg-crime text-chalk [color-scheme:dark] selection:bg-tape selection:text-crime">
      <CaseHero project={project} />
      <Pitch />
      <HowItPlays />
      <Mysteries />
      <Engineering />
      <Closing project={project} />
    </main>
  );
}
