"use client";

import { Source_Serif_4 } from "next/font/google";
import Link from "next/link";
import { useRef } from "react";
import { Cue } from "@/components/cue/cue";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";
import { CLAIMS } from "@/lib/pricing";
import { RELEASED } from "@/lib/release";
import { SITE } from "@/lib/site";

/** The slant of the Xd in the logo. It is only used down here, so it is not loaded ahead. */
const slanted = Source_Serif_4({ subsets: ["latin"], style: "italic", axes: ["opsz"], preload: false });

const LINKS = [
  ["GitHub", SITE.repo],
  ["npm", SITE.npm],
  ["Releases", `${SITE.repo}/releases`],
  ["Guide", `${SITE.repo}/blob/main/docs/GUIDE.md`],
  ["Sponsor", SITE.sponsor],
  ["Buy me a chai", SITE.chai],
] as const;

/** The name as wide as the window, its letters rising, with Cue landing on the n. */
function Wordmark() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia(root).add(MOTION, () => {
        gsap
          .timeline({ scrollTrigger: { trigger: root.current, start: "top bottom-=40", once: true } })
          .from("[data-letter]", { yPercent: 110, duration: 0.9, ease: "power4.out", stagger: 0.06 })
          .from("[data-cue]", { yPercent: -120, duration: 0.45, ease: "power2.in" }, 0.85)
          .from("[data-cue]", { autoAlpha: 0, duration: 0.15 }, 0.85)
          .to("[data-land]", { scaleY: 0.86, transformOrigin: "50% 86%", duration: 0.09, repeat: 1, yoyo: true })
          .to("[data-cue]", { y: "0.07em", duration: 0.09, repeat: 1, yoyo: true }, "<");
      });
    },
    { scope: root },
  );

  // Every length is in em: the type is 4.47 em wide, and 22cqw makes that the width of the window.
  return (
    <div className="@container">
      <div ref={root} role="img" aria-label={SITE.name} className="relative text-[22cqw] leading-none whitespace-nowrap select-none">
        <div aria-hidden className="h-[0.9em] overflow-y-clip font-semibold tracking-[-0.045em]">
          {[..."Launch"].map((letter) => (
            <span key={letter} data-letter data-land={letter === "n" ? "" : undefined} className="inline-block">
              {letter}
            </span>
          ))}
          {[..."Xd"].map((letter) => (
            <span key={letter} data-letter className={`${slanted.className} inline-block text-[1.04em] font-normal tracking-[-0.02em]`}>
              {letter}
            </span>
          ))}
        </div>
        <div data-cue className="pointer-events-none absolute -top-[0.455em] left-[1.59em]">
          <Cue mood="ready" brackets={false} className="block size-[1em]" />
        </div>
      </div>
    </div>
  );
}

export function SiteFooter() {
  const link = "hover:underline hover:underline-offset-4";
  return (
    <footer className="ground-ink overflow-x-clip pb-6 lg:pb-20">
      <div className="gutter">
        <div className="mx-auto grid max-w-[100rem] gap-x-16 gap-y-8 border-t pt-10 lg:grid-cols-2">
          <ul className="flex flex-wrap content-start gap-x-8 gap-y-3">
            <li>
              <Link href="/features" className={link}>
                Features
              </Link>
            </li>
            <li>
              <Link href="/guides" className={link}>
                Guides
              </Link>
            </li>
            {RELEASED && (
              <li>
                <Link href="/#pricing" className={link}>
                  Pricing
                </Link>
              </li>
            )}
            {LINKS.map(([name, href]) => (
              <li key={name}>
                <a href={href} className={link}>
                  {name}
                </a>
              </li>
            ))}
          </ul>
          <p className="max-w-[80ch] text-sm text-muted-foreground">
            {CLAIMS.footer}{" "}
            <a href="https://github.com/rishabh21g" className="underline underline-offset-4">
              rishabh21g
            </a>
            . LaunchXd is independent and not affiliated with Anthropic or OpenAI. Painting: Frederic Edwin Church, Twilight in the Wilderness, 1860, The Cleveland Museum of Art, CC0.
          </p>
        </div>
      </div>
      <div className="pt-[max(4rem,11vw)]">
        <Wordmark />
      </div>
    </footer>
  );
}
