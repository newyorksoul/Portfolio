import type { StaticImageData } from "next/image";
import type { links } from "./data";

export type SectionName = (typeof links)[number]["name"] | "Home";

export type PlatformLink =
  | { kind: "web"; label: string; href: string }
  | { kind: "appStore"; href: string }
  | { kind: "googlePlay"; href?: string; status: "live" | "soon" };

export type ProjectFrame = "phone" | "browser" | "card" | "none";

export type Project = {
  slug: string;
  title: string;
  year: string;
  role: string;
  tagline: string;
  description: string;
  tags: string[];
  image: StaticImageData;
  imageAlt: string;
  frame: ProjectFrame;
  /** Card colors, independent of the site theme. */
  palette: { bg: string; fg: string; muted: string; accent: string };
  links: PlatformLink[];
  featured?: boolean;
  /** Has a page at /work/[slug]. */
  caseStudy?: boolean;
};

export type Experience = {
  title: string;
  org: string;
  description: string;
  date: string;
};
