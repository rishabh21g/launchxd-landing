"use client";

import { useRef, type FocusEvent } from "react";
import { FeatureLink } from "@/components/features/feature-link";
import { Frame } from "@/components/features/frame";
import type { Feature } from "@/lib/features";
import { gsap, useGSAP } from "@/lib/gsap";

const DECK = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";

/** Dark sheets on a lighter ground. Each one slides over the last, which sinks back a little. */
export function GroupFinish({ features }: { features: Feature[] }) {
  const root = useRef<HTMLUListElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(DECK, () => {
        const sheets = gsap.utils.toArray<HTMLElement>("[data-sheet]");
        sheets.slice(0, -1).forEach((sheet, i) => {
          gsap.to(sheet, {
            scale: 0.93,
            transformOrigin: "50% 0%",
            ease: "none",
            scrollTrigger: { trigger: sheets[i + 1].parentElement, start: "top bottom", end: "top 15%", scrub: true },
          });
        });
      });
    },
    { scope: root },
  );

  // a sheet reached with the keyboard may lie under the others, so scroll to where it is on top
  const uncover = (e: FocusEvent<HTMLUListElement>) => {
    const list = root.current;
    if (!list || !window.matchMedia(DECK).matches || !e.target.matches(":focus-visible")) return;
    const rows = Array.from(list.children) as HTMLElement[];
    const i = rows.findIndex((row) => row.contains(e.target));
    const step = rows[0].offsetHeight + parseFloat(getComputedStyle(list).rowGap);
    window.scrollTo({ top: list.getBoundingClientRect().top + window.scrollY + i * step - 96 });
  };

  return (
    <ul ref={root} onFocus={uncover} className="grid gap-8 lg:gap-24">
      {features.map((feature, i) => (
        <li key={feature.slug} style={{ top: `${6 + i * 0.9}rem` }} className="lg:motion-safe:sticky">
          <div data-sheet className="ground-ink relative grid overflow-hidden rounded-xl lg:grid-cols-[2fr_3fr]">
            <Frame slug={feature.slug} className="rounded-none lg:order-2" />
            <div className="flex flex-col justify-between gap-6 p-6 sm:p-10">
              <h3 className="text-[clamp(1.875rem,3.4vw,3.25rem)] font-heading font-medium leading-[1.04] tracking-[-0.022em]">
                <FeatureLink feature={feature} />
              </h3>
              <p className="max-w-[34ch] text-lede text-muted-foreground">{feature.line}</p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
