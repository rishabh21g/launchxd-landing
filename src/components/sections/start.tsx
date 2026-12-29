"use client";

import { useRef } from "react";
import { Command } from "@/components/command";
import { ImageTrail } from "@/components/ui/image-trail";
import { FILMS, still } from "@/lib/films";
import { gsap, MOTION, SplitText, useGSAP } from "@/lib/gsap";
import { CLAIMS } from "@/lib/pricing";
import { RELEASED } from "@/lib/release";
import { SITE } from "@/lib/site";

const STILLS = FILMS.filter((f) => !f.square).map((f) => still(f.slug));
const NEEDS = [
  { name: "Node.js 22 or later", href: "https://nodejs.org" },
  { name: "FFmpeg", href: "https://ffmpeg.org" },
  { name: "Claude Code, signed in", href: "https://claude.com/claude-code" },
];

/** The last call. The heading's lines slide together, and film stills follow the pointer behind them. */
export function Start() {
  const heading = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        SplitText.create(heading.current, {
          type: "lines",
          autoSplit: true,
          onSplit: ({ lines }) =>
            gsap.from(lines, {
              x: (i) => window.innerWidth * (i % 2 ? 0.22 : -0.22),
              ease: "none",
              scrollTrigger: { trigger: heading.current, start: "top bottom", end: "center 60%", scrub: 0.4 },
            }),
        });
      });
    },
    { scope: heading },
  );

  return (
    <section id="start" className="ground-ink flex min-h-svh flex-col">
      <ImageTrail
        images={STILLS}
        threshold={120}
        maxItems={7}
        rotationRange={18}
        className="flex flex-1 flex-col justify-end"
        overlayClassName="z-0 [mask-image:linear-gradient(to_bottom,transparent,black_12%,black_85%,transparent)] motion-reduce:hidden pointer-coarse:hidden"
        imageClassName="aspect-video w-72 opacity-50 shadow-none"
      >
        <div className="gutter relative z-10 pt-32 pb-10 sm:pt-44 sm:pb-14">
          <h2 ref={heading} className="mx-auto max-w-[100rem] font-heading font-medium text-[clamp(3.25rem,11vw,11rem)] leading-[0.96] tracking-[-0.03em]">
            Your next launch is one line away
          </h2>
        </div>
      </ImageTrail>
      <div className="gutter pb-28 sm:pb-32">
        <div className="mx-auto flex max-w-[100rem] flex-col items-start gap-8 lg:flex-row lg:items-center lg:gap-14">
          <Command className="shrink-0" />
          <div>
            <p className="max-w-[60ch] text-lede">
              It installs the agents and opens the studio in your browser. {RELEASED ? `${CLAIMS.films} Your own Claude plan does the work.` : "LaunchXd is free and open source; your own Claude plan does the work."}
            </p>
            <p className="mt-3 max-w-[60ch] text-muted-foreground">
              Want it in your Dock? <code className="font-mono text-foreground">{SITE.macCommand}</code> installs the Mac app.
            </p>
            <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-muted-foreground">
              <span>You need</span>
              {NEEDS.map((need) => (
                <a key={need.name} href={need.href} className="focus-ring rounded-xs text-foreground underline decoration-border-strong underline-offset-4 hover:decoration-current">
                  {need.name}
                </a>
              ))}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
