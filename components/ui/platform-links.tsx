import Image from "next/image";
import type { PlatformLink } from "@/lib/types";
import { cn } from "@/lib/utils";
import appStoreBadge from "@/public/images/app-store-badge.svg";
import googlePlayBadge from "@/public/images/google-play-badge.svg";

/** Store badges and web links for a project. Badges are Apple's and Google's official artwork. */
export default function PlatformLinks({ links, className }: { links: PlatformLink[]; className?: string }) {
  if (links.length === 0) return null;

  return (
    <ul className={cn("flex flex-wrap items-center gap-3", className)} data-cursor-ignore>
      {links.map((link) => {
        switch (link.kind) {
          case "appStore":
            return (
              <li key="appStore">
                <a href={link.href} target="_blank" rel="noreferrer" className="block transition-transform duration-300 hover:-translate-y-0.5">
                  <Image src={appStoreBadge} alt="Download on the App Store" className="h-11 w-auto" />
                </a>
              </li>
            );
          case "googlePlay":
            return link.status === "live" && link.href ? (
              <li key="googlePlay">
                <a href={link.href} target="_blank" rel="noreferrer" className="block transition-transform duration-300 hover:-translate-y-0.5">
                  <Image src={googlePlayBadge} alt="Get it on Google Play" className="h-11 w-auto" />
                </a>
              </li>
            ) : (
              <li key="googlePlay" className="flex items-center gap-3">
                <Image src={googlePlayBadge} alt="Google Play" className="h-11 w-auto opacity-35 grayscale" />
                <span className="font-mono text-[10px] uppercase leading-tight tracking-[0.14em] opacity-70">
                  Coming
                  <br />
                  soon
                </span>
              </li>
            );
          case "web":
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex h-11 items-center gap-2 rounded-full border border-current/30 px-5 text-sm transition-colors duration-300 hover:border-current"
                >
                  {link.label}
                  <span aria-hidden className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    ↗
                  </span>
                </a>
              </li>
            );
        }
      })}
    </ul>
  );
}
