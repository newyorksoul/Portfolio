import { cn } from "@/lib/utils";

/** The small mono "( Label )" that opens each section. */
export default function SectionLabel({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("font-mono text-xs uppercase tracking-[0.18em] text-muted", className)}>
      <span aria-hidden>( </span>
      {children}
      <span aria-hidden> )</span>
    </p>
  );
}
