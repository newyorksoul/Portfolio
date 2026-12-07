import Marquee from "@/components/motion/marquee";
import { cn } from "@/lib/utils";

/** A strip of yellow crime-scene tape with scrolling text. */
export default function PoliceTape({
  text = "Everyone’s invited ✕ Not everyone’s leaving ✕",
  reverse,
  duration = 28,
  className,
}: {
  text?: string;
  reverse?: boolean;
  duration?: number;
  className?: string;
}) {
  return (
    <div aria-hidden className={cn("bg-tape py-1.5 text-crime shadow-[0_10px_30px_-10px_rgb(0_0_0/0.6)] sm:py-2", className)}>
      <Marquee reverse={reverse} duration={duration} fade={false}>
        {Array.from({ length: 4 }, (_, i) => (
          <span key={i} className="whitespace-nowrap px-3 font-tape text-xl uppercase leading-none tracking-[0.14em] sm:text-2xl">
            {text}
          </span>
        ))}
      </Marquee>
    </div>
  );
}
