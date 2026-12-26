"use client";

import { useRef } from "react";
import { Accent } from "@/components/brand";
import { createStory, NUDGES } from "@/components/sections/story-canvas";
import { gsap, MOTION, STILL, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/** Each line, and when it comes and goes. One unit of the timeline is one screen of scroll. */
const LINES = [
  { text: "You built the thing.", from: 0.5, to: 1.32 },
  { text: "Now it needs a video.", from: 1.42, to: 1.9 },
  { text: "You nudge one keyframe for the ninth time.", from: 2.08, to: 2.76 },
  { text: "You export.\nYou spot a typo.", from: 2.88, to: 3.52 },
];
const SCREENS = 4.5;

/** Making a video by hand, told in tiles cut from our films. In the end they fly together into Cue. */
export function Story() {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const spot = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add({ moving: MOTION, still: STILL, small: "(max-width: 639px)" }, (context) => {
        if (!root.current || !canvas.current || !spot.current) return;
        const { moving, small } = context.conditions ?? {};
        const lines = gsap.utils.toArray<HTMLElement>("[data-line]", root.current);
        const { state, tiles, piles, measure, draw, load } = createStory(canvas.current, lines, spot.current, Boolean(small));

        if (moving) {
          const tl = gsap.timeline({
            defaults: { ease: "none" },
            onUpdate: draw,
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom bottom", scrub: 0.5 },
          });
          LINES.forEach(({ from, to }, i) => {
            tl.fromTo(lines[i], { opacity: 0, y: 70, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.14, ease: "power3.out" }, from);
            tl.to(lines[i], { opacity: 0, y: -60, scale: 1.04, duration: 0.1, ease: "power2.in" }, to);
          });

          tl.to(state, { drift: 1, duration: 1.86 }, 0);
          tl.to(tiles, { track: 1, duration: 0.2, ease: "power3.inOut", stagger: { amount: 0.16, from: "random" } }, 1.86);
          tl.to(state, { lanes: 1, duration: 0.14 }, 2);
          for (let n = 1; n <= NUDGES; n++) tl.to(state, { nudge: n, duration: 0.032, ease: "power3.out" }, 2.22 + (n - 1) * 0.056);

          tl.to(state, { lanes: 0, duration: 0.1 }, 2.78);
          for (let pile = 0; pile < piles; pile++) {
            const at = 2.78 + (pile / piles) * 0.46;
            const own = tiles.filter((tile) => tile.pile === pile);
            tl.to(own, { file: 1, duration: 0.12, ease: "power3.inOut", stagger: { amount: 0.06 } }, at);
            tl.to(state, { names: pile + 1, duration: 0.04 }, at + 0.12);
          }

          tl.to(state, { labels: 0, duration: 0.08 }, 3.5);
          tl.to(tiles, { cue: 1, duration: 0.3, ease: "power3.inOut", stagger: { amount: 0.16, from: "random" } }, 3.54);
          tl.to(state, { body: 1, duration: 0.08 }, 3.94);
          tl.to(state, { eyes: 1, duration: 0.08, ease: "back.out(2)" }, 3.9);
          tl.to(state, { brackets: 1, duration: 0.12, ease: "back.out(2.4)" }, 4);
          tl.fromTo("[data-last]", { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.12, ease: "power3.out", stagger: 0.06 }, 4.02);
          tl.to(state, { lids: 0.08, duration: 0.025 }, 4.28);
          tl.to(state, { lids: 1, duration: 0.04 }, 4.32);
          tl.set({}, {}, SCREENS);
        } else {
          tiles.forEach((tile) => (tile.cue = 1));
          Object.assign(state, { body: 1, eyes: 1, brackets: 1 });
        }

        // Watching the canvas covers window resizes, late fonts and phone toolbars.
        const resize = new ResizeObserver(() => {
          measure();
          draw();
        });
        [canvas.current, spot.current, ...lines].forEach((element) => resize.observe(element));
        const near = new IntersectionObserver(
          ([entry]) => {
            if (!entry.isIntersecting) return;
            near.disconnect();
            load();
          },
          { rootMargin: "100% 0px" },
        );
        near.observe(root.current);
        return () => {
          resize.disconnect();
          near.disconnect();
        };
      });
    },
    { scope: root },
  );

  return (
    <section id="story" ref={root} className="ground-paper relative motion-safe:h-[450svh]">
      <div className="top-0 overflow-hidden motion-safe:sticky motion-safe:h-svh">
        <canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-0 size-full font-mono" />
        <div className="gutter relative text-center motion-safe:h-full motion-reduce:space-y-8 motion-reduce:pt-28">
          {LINES.map(({ text }, i) => (
            <div key={text} className="motion-safe:gutter motion-safe:pointer-events-none motion-safe:absolute motion-safe:inset-0 motion-safe:grid motion-safe:place-items-center">
              <p data-line className={cn("mx-auto max-w-[19ch] text-display font-medium text-balance whitespace-pre-line", i > 0 && "motion-safe:opacity-0")}>
                {text}
              </p>
            </div>
          ))}
          <div className="flex flex-col items-center justify-center pt-20 pb-6 motion-safe:h-full motion-reduce:pb-28 lg:pb-24">
            <div ref={spot} aria-hidden className="size-[min(42svh,68vw,27rem)] shrink-0" />
            <h2 data-last className="mt-8 text-display font-medium motion-safe:opacity-0">
              So we built you a <Accent>crew</Accent>.
            </h2>
            <p data-last className="mt-5 max-w-[46ch] text-lede text-pretty text-muted-foreground motion-safe:opacity-0">
              Describe the film, the agents make it, and you change what you like.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
