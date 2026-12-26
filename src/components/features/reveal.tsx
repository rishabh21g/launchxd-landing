"use client";

import { useRef } from "react";
import { gsap, MOTION, SplitText, useGSAP } from "@/lib/gsap";

/**
 * Entrances for what is inside, by attribute: data-title (words land), data-pop (springs in), data-rise (comes up),
 * data-slide="left|right" (drives in from that side), data-lit (words light up with the scroll), data-typed (words appear one by one).
 */
export function Reveal({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        const each = (name: string, run: (el: HTMLElement) => void) => gsap.utils.toArray<HTMLElement>(`[data-${name}]`).forEach(run);
        const splits: SplitText[] = [];
        // a paragraph may not carry an aria-label, and whole words read well without one
        const words = (el: HTMLElement, aria: "auto" | "none" = "none") => {
          const split = SplitText.create(el, { type: "words", aria });
          splits.push(split);
          return split.words;
        };

        each("title", (el) => {
          gsap.from(words(el, "auto"), { yPercent: 70, rotation: 5, opacity: 0, transformOrigin: "0% 100%", duration: 0.9, stagger: 0.07, ease: "power4.out" });
        });
        each("pop", (el) => {
          gsap.from(el, { scale: 0.4, rotation: -14, opacity: 0, duration: 0.9, delay: 0.25, ease: "back.out(1.8)" });
        });
        each("rise", (el) => {
          gsap.from(el, { y: 64, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 95%", once: true } });
        });
        each("slide", (el) => {
          const from = el.dataset.slide === "left" ? -1 : 1;
          gsap.from(el, { xPercent: from * 28, rotation: from * 3, ease: "power2.out", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "top 25%", scrub: 0.4 } });
        });
        each("lit", (el) => {
          gsap.from(words(el), { opacity: 0.16, stagger: 0.1, ease: "none", scrollTrigger: { trigger: el, start: "top 88%", end: "top 50%", scrub: 0.3 } });
        });
        each("typed", (el) => {
          gsap.from(words(el), { opacity: 0, duration: 0.01, stagger: 0.07, ease: "none", scrollTrigger: { trigger: el, start: "top 85%", once: true } });
        });
        return () => splits.forEach((split) => split.revert());
      });
    },
    { scope: root },
  );

  return <div ref={root}>{children}</div>;
}
