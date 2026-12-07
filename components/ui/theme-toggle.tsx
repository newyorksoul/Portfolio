"use client";

import { toggleTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";

export default function ThemeToggle({ className }: { className?: string }) {
  return (
    <button
      type="button"
      aria-label="Switch between light and dark theme"
      title="Lights on / lights out"
      onClick={(e) => {
        // Keyboard clicks report 0,0, so fall back to the button's center.
        const rect = e.currentTarget.getBoundingClientRect();
        const fromPointer = e.clientX !== 0 || e.clientY !== 0;
        toggleTheme({
          x: fromPointer ? e.clientX : rect.left + rect.width / 2,
          y: fromPointer ? e.clientY : rect.top + rect.height / 2,
        });
      }}
      className={cn(
        "group relative grid size-11 place-items-center overflow-hidden rounded-full border border-line bg-paper/70 text-ink backdrop-blur-md transition-colors hover:bg-paper",
        className,
      )}
    >
      {/* Sun: shown in light mode */}
      <svg
        viewBox="0 0 24 24"
        aria-hidden
        className="absolute size-5 transition-all duration-500 ease-[var(--ease-out-expo)] dark:-translate-y-8 dark:rotate-90 dark:opacity-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      >
        <circle cx="12" cy="12" r="4.2" />
        <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
      </svg>
      {/* Moon: shown in dark mode */}
      <svg
        viewBox="0 0 24 24"
        aria-hidden
        className="absolute size-5 translate-y-8 -rotate-90 opacity-0 transition-all duration-500 ease-[var(--ease-out-expo)] dark:translate-y-0 dark:rotate-0 dark:opacity-100"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      >
        <path d="M20 14.6A8.2 8.2 0 0 1 9.4 4a8.2 8.2 0 1 0 10.6 10.6Z" />
      </svg>
    </button>
  );
}
