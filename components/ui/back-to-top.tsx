"use client";

import { useLenis } from "lenis/react";

export default function BackToTop() {
  const lenis = useLenis();
  return (
    <button
      type="button"
      onClick={() => (lenis ? lenis.scrollTo(0, { duration: 1.6 }) : window.scrollTo({ top: 0, behavior: "smooth" }))}
      className="group inline-flex items-center gap-2 text-ink"
    >
      Back to top
      <span aria-hidden className="transition-transform duration-300 group-hover:-translate-y-1">
        ↑
      </span>
    </button>
  );
}
