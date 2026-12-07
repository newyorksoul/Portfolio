import Image, { type StaticImageData } from "next/image";
import { cn } from "@/lib/utils";

/** A phone shell for frameless screenshots. */
export function PhoneFrame({
  src,
  alt,
  sizes,
  className,
}: {
  src: StaticImageData | string;
  alt: string;
  sizes: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative aspect-[720/1564] rounded-[2.4rem] bg-[#111113] p-[0.45rem] shadow-[0_30px_80px_-20px_rgb(0_0_0/0.6)] ring-1 ring-white/10",
        className,
      )}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[2rem] bg-black">
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover object-top" />
      </div>
    </div>
  );
}

export function BrowserFrame({
  src,
  alt,
  url,
  sizes,
  className,
}: {
  src: StaticImageData;
  alt: string;
  url: string;
  sizes: string;
  className?: string;
}) {
  return (
    <div className={cn("overflow-hidden rounded-xl bg-white shadow-[0_30px_80px_-20px_rgb(0_0_0/0.45)] ring-1 ring-black/10", className)}>
      <div className="flex items-center gap-2 border-b border-black/10 bg-[#f4f1ec] px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 flex-1 truncate rounded-md bg-white px-3 py-1 text-center font-mono text-[11px] text-black/60">{url}</span>
      </div>
      <Image src={src} alt={alt} sizes={sizes} className="h-auto w-full" />
    </div>
  );
}

/** A rounded screenshot at its own aspect ratio, for crops that aren't phone-shaped. */
export function CardFrame({ src, alt, sizes, className }: { src: StaticImageData; alt: string; sizes: string; className?: string }) {
  return (
    <div
      className={cn("relative overflow-hidden rounded-[1.75rem] shadow-[0_30px_80px_-20px_rgb(0_0_0/0.6)] ring-1 ring-white/10", className)}
      style={{ aspectRatio: `${src.width} / ${src.height}` }}
    >
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
    </div>
  );
}
