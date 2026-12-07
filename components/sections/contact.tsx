"use client";

import { useRef, useState, useTransition } from "react";
import toast from "react-hot-toast";
import { sendEmail } from "@/actions/sendEmail";
import { site } from "@/lib/data";
import TrackedSection from "@/components/ui/tracked-section";
import SectionLabel from "@/components/ui/section-label";
import RevealLines from "@/components/motion/reveal-lines";
import Magnetic from "@/components/motion/magnetic";
import Reveal from "@/components/motion/reveal";
import { LuCheck, LuCopy } from "react-icons/lu";

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [pending, startTransition] = useTransition();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      toast.success("Email copied");
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(async () => {
      const { error } = await sendEmail(formData);
      if (error) {
        toast.error(error);
        return;
      }
      toast.success("Message sent. Talk soon!");
      formRef.current?.reset();
    });
  };

  const field =
    "peer w-full border-0 border-b border-line bg-transparent px-0 pb-3 pt-2 text-lg text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-ink focus-visible:outline-none";

  return (
    <TrackedSection name="Contact" id="contact" className="mx-auto max-w-[90rem] scroll-mt-4 px-5 pb-24 pt-28 sm:px-8 md:pb-32 md:pt-40">
      <SectionLabel>Contact</SectionLabel>
      <RevealLines
        lines={["Let’s _talk._"]}
        emClassName="italic text-accent"
        className="mt-4 font-serif text-[clamp(5rem,17vw,16rem)] leading-[0.85] tracking-[-0.035em]"
      />

      <div className="mt-14 grid gap-14 md:mt-20 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <p className="max-w-md text-lg leading-relaxed text-muted">
            Available for freelance and contract work, and open to full-time roles in mobile, React Native or full-stack
            engineering.
          </p>
          <Magnetic className="mt-8" strength={0.2}>
            <button
              type="button"
              onClick={copyEmail}
              className="group flex items-center gap-4 rounded-full border border-line py-3 pl-6 pr-3 text-lg text-ink transition-colors duration-300 hover:border-ink sm:text-xl"
            >
              {site.email}
              <span className="grid size-10 place-items-center rounded-full bg-accent text-accent-ink transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:rotate-[-8deg] group-hover:scale-110">
                {copied ? <LuCheck aria-hidden /> : <LuCopy aria-hidden />}
                <span className="sr-only">{copied ? "Copied" : "Copy email address"}</span>
              </span>
            </button>
          </Magnetic>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-ink">
            <li>
              <a className="hover:text-accent" href={site.linkedin} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
            </li>
            <li>
              <a className="hover:text-accent" href={site.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
            </li>
            <li>
              <a className="hover:text-accent" href={site.resume} download>
                Résumé ↓
              </a>
            </li>
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-6 md:col-start-7">
          <form ref={formRef} onSubmit={onSubmit} className="space-y-8">
            <label className="block">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted">Your email</span>
              <input className={field} name="senderEmail" type="email" required maxLength={500} placeholder="you@company.com" autoComplete="email" />
            </label>
            <label className="block">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted">Message</span>
              <textarea
                className={`${field} min-h-40 resize-y`}
                name="message"
                required
                maxLength={5000}
                placeholder="Tell me about your project or role…"
              />
            </label>
            <button
              type="submit"
              disabled={pending}
              className="group inline-flex h-14 items-center gap-3 rounded-full bg-ink px-8 text-sm font-medium text-paper transition-transform duration-300 hover:scale-[1.03] active:scale-95 disabled:pointer-events-none disabled:opacity-60"
            >
              {pending ? (
                <>
                  <span className="size-4 animate-spin rounded-full border-2 border-paper/30 border-t-paper" />
                  Sending…
                </>
              ) : (
                <>
                  Send message
                  <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </>
              )}
            </button>
          </form>
        </Reveal>
      </div>
    </TrackedSection>
  );
}
