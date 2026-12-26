"use client";

import { useRef } from "react";
import { Accent } from "@/components/brand";
import { GooeyTextReveal } from "@/components/ui/gooey-text-reveal";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";
import { SITE } from "@/lib/site";

const CREDITS = [
  { job: "Directed and animated by", name: "Director", skill: "launchxd" },
  { job: "After a post you love, studied by", name: "Inspire", skill: "launchxd-inspire" },
  { job: "Effects and kinetic type by", name: "Studio", skill: "launchxd-studio" },
  { job: "Interviews cut by", name: "Talking head", skill: "launchxd-talking-head" },
  { job: "Sound and mix by", name: "Sound", skill: "launchxd-sound" },
  { job: "Music, fonts and photos found by", name: "Scout", skill: "launchxd-assets" },
];

/** The six agents, as the end credits of a film. */
export function Agents() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        gsap.utils.toArray<HTMLElement>("[data-credit]").forEach((credit) => {
          gsap.from(credit, { opacity: 0.2, y: 48, ease: "none", scrollTrigger: { trigger: credit, start: "top 95%", end: "top 60%", scrub: true } });
        });
      });
    },
    { scope: root },
  );

  const row = "grid gap-x-10 gap-y-1 sm:grid-cols-2 sm:items-baseline";
  const job = "text-muted-foreground sm:text-right sm:text-lg";
  const name = "text-[clamp(2.25rem,5.4vw,4.75rem)] leading-[1.05] font-medium tracking-[-0.035em]";
  return (
    <section id="agents" ref={root} className="gutter py-28 sm:py-44">
      <div className="mx-auto max-w-6xl">
        <GooeyTextReveal mode="scroll">
          <h2 className="text-title font-medium sm:text-center">
            Six agents in the <Accent>credits</Accent>
          </h2>
        </GooeyTextReveal>
        <p className="mt-6 max-w-[50ch] text-lede text-muted-foreground sm:mx-auto sm:text-center">
          They work together on a film. You can also call one by name in the chat, in Claude Code, Codex or Cursor.
        </p>
        <dl className="mt-20 grid gap-12 sm:mt-28 sm:gap-16">
          {CREDITS.map((credit) => (
            <div key={credit.skill} data-credit className={row}>
              <dt className={job}>{credit.job}</dt>
              <dd>
                <a href={`${SITE.repo}/tree/main/skills/${credit.skill}`} className="group inline-block outline-none">
                  <span className={`${name} block transition-colors group-hover:text-flare group-focus-visible:text-flare`}>{credit.name}</span>
                  <code className="mt-2 block font-mono text-sm text-muted-foreground">/{credit.skill}</code>
                </a>
              </dd>
            </div>
          ))}
          <div data-credit className={row}>
            <dt className={job}>Final cut by</dt>
            <dd className={name}>
              <Accent>You</Accent>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
