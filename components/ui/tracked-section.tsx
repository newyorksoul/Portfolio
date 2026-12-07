"use client";

import { useSectionInView } from "@/lib/hooks";
import type { SectionName } from "@/lib/types";

/** A <section> that updates the header's active link while it's on screen. */
export default function TrackedSection({ name, ...props }: { name: SectionName } & React.ComponentProps<"section">) {
  const ref = useSectionInView<HTMLElement>(name);
  return <section ref={ref} {...props} />;
}
