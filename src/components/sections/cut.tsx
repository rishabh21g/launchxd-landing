"use client";

import { Fragment, useRef } from "react";
import { Accent } from "@/components/brand";
import { Cue } from "@/components/cue/cue";
import { GooeyTextReveal } from "@/components/ui/gooey-text-reveal";
import { gsap, MOTION, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type Piece = { say: string; seconds: number; cut?: boolean };
const TAKE: Piece[] = [
  { say: "So, um,", seconds: 1.6, cut: true },
  { say: "we built this in a weekend,", seconds: 2.4 },
  { say: "and, uh, you know,", seconds: 2.2, cut: true },
  { say: "nobody noticed.", seconds: 1.5 },
  { say: "Like, at all. Sorry, let me start again.", seconds: 3.6, cut: true },
  { say: "Then we made a film about it.", seconds: 2.5 },
];
const total = (pieces: Piece[]) => pieces.reduce((sum, p) => sum + p.seconds, 0);
const BEFORE = total(TAKE);
const AFTER = total(TAKE.filter((p) => !p.cut));
const percent = (seconds: number) => (seconds / BEFORE) * 100;
const CUTS = TAKE.flatMap((piece, i) => (piece.cut ? [i] : []));
/** Seconds already cut from in front of a piece once `done` cuts are made. */
const gone = (piece: number, done: number) => total(CUTS.slice(0, done).filter((i) => i < piece).map((i) => TAKE[i]));
const bars = (piece: number, n: number) =>
  Array.from({ length: n }, (_, i) => Math.round(26 + 66 * Math.abs(Math.sin(piece * 2.1 + i * 1.7) * Math.cos(i * 0.6 + piece))));

type Spot = { x: number; y: number };

/** Scrolling runs a blade along a take. Each filler it crosses drops out, and the sentence and the timeline close up. */
export function Cut() {
  const root = useRef<HTMLElement>(null);
  const spoken = useRef<HTMLParagraphElement>(null);
  const clock = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION, () => {
        const text = spoken.current;
        if (!text) return;
        const words = gsap.utils.toArray<HTMLElement>("[data-word]", text);
        const wordsOf = (piece: number) => words.filter((word) => Number(word.dataset.word) === piece);

        // Where every word sits after each cut. The words then move there with transforms, so nothing reflows.
        let spots: Map<Element, Spot>[] = [];
        let heights: number[] = [];
        const measure = () => {
          spots = [];
          heights = [];
          for (let done = 0; done <= CUTS.length; done++) {
            if (done) wordsOf(CUTS[done - 1]).forEach((word) => (word.style.display = "none"));
            spots.push(new Map(words.map((word) => [word, { x: word.offsetLeft, y: word.offsetTop }])));
            heights.push(text.offsetHeight);
          }
          words.forEach((word) => (word.style.display = ""));
        };
        measure();
        ScrollTrigger.addEventListener("refreshInit", measure);

        const spot = (el: Element, done: number) => spots[done].get(el) ?? { x: 0, y: 0 };
        const x = (done: number) => (_: number, el: Element) => spot(el, done).x - spot(el, 0).x;
        const y = (done: number) => (_: number, el: Element) => spot(el, done).y - spot(el, 0).y;
        const dim = (done: number) => (_: number, el: Element) => {
          const [was, is] = [spot(el, done - 1), spot(el, done)];
          return was.x !== is.x && was.y !== is.y ? 0 : 1;
        };
        const lift = (done: number) => () => heights[done] - heights[0];

        const time = { left: BEFORE };
        const show = () => {
          if (clock.current) clock.current.textContent = time.left.toFixed(1);
        };
        show();

        const tl = gsap.timeline({
          defaults: { ease: "power1.inOut", immediateRender: false },
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.5, invalidateOnRefresh: true },
          onUpdate: show,
        });
        gsap.set("[data-strike]", { scaleX: 0 });

        let blade = 0;
        const travel = (to: number, duration: number, at: number) => {
          tl.fromTo("[data-blade]", { xPercent: percent(blade) }, { xPercent: percent(to), duration }, at);
          blade = to;
        };
        const snip = (at: number) => tl.fromTo("[data-snip]", { scaleY: 1 }, { scaleY: 0.82, duration: 0.08, repeat: 1, yoyo: true }, at);

        CUTS.forEach((piece, n) => {
          const done = n + 1;
          const { seconds } = TAKE[piece];
          const from = total(TAKE.slice(0, piece)) - gone(piece, n);
          const dropped = wordsOf(piece);
          const later = words.filter((word) => !CUTS.slice(0, done).includes(Number(word.dataset.word)));

          // Run to the filler, then along it: the words are struck out as the blade passes.
          const start = tl.duration() + 0.1;
          if (from !== blade) travel(from, 0.45, start);
          const pass = from ? start + 0.5 : start;
          snip(pass);
          travel(from + seconds, 0.6, pass + 0.1);
          tl.fromTo(`[data-strike="${piece}"]`, { scaleX: 0 }, { scaleX: 1, duration: 0.6 / dropped.length, stagger: 0.6 / dropped.length, ease: "none" }, pass + 0.1);
          const fall = pass + 0.75;
          snip(fall);

          // Both pieces drop out.
          tl.fromTo(
            dropped,
            { x: x(n), y: y(n), rotation: 0, opacity: 1 },
            { y: (i, el) => y(n)(i, el) + 90 + (i % 3) * 30, rotation: (i) => (i % 2 ? 14 : -11), opacity: 0, duration: 0.45, stagger: 0.02, ease: "power2.in" },
            fall,
          ).fromTo(`[data-clip="${piece}"]`, { yPercent: 0, rotation: 0, opacity: 1 }, { yPercent: 90, rotation: 7, opacity: 0, duration: 0.45, ease: "power2.in" }, fall);

          // Then the gap closes. A word that changes line fades on its way, so it does not cross the others.
          const close = fall + 0.4;
          travel(from, 0.55, close);
          tl.fromTo(later, { x: x(n), y: y(n) }, { x: x(done), y: y(done), duration: 0.55 }, close)
            .fromTo(later, { opacity: 1 }, { opacity: dim(done), duration: 0.275, repeat: 1, yoyo: true }, close)
            .fromTo("[data-deck]", { y: lift(n) }, { y: lift(done), duration: 0.55 }, close)
            .fromTo("[data-middle]", { y: () => -lift(n)() / 2 }, { y: () => -lift(done)() / 2, duration: 0.55 }, close)
            .fromTo(time, { left: BEFORE - total(CUTS.slice(0, n).map((i) => TAKE[i])) }, { left: BEFORE - total(CUTS.slice(0, done).map((i) => TAKE[i])), duration: 0.55 }, close);
          TAKE.forEach((clip, i) => {
            if (i <= piece) return;
            tl.fromTo(`[data-clip="${i}"]`, { xPercent: (-gone(i, n) / clip.seconds) * 100 }, { xPercent: (-gone(i, done) / clip.seconds) * 100, duration: 0.55 }, close);
          });
        });
        travel(AFTER, 0.6, tl.duration() + 0.1);
        tl.to({}, { duration: 0.4 });

        return () => {
          ScrollTrigger.removeEventListener("refreshInit", measure);
          if (clock.current) clock.current.textContent = AFTER.toFixed(1);
        };
      });
    },
    { scope: root },
  );

  return (
    <section id="cut" ref={root} className="ground-ink relative overflow-x-clip motion-safe:h-[360svh]">
      <div className="gutter top-0 flex min-h-svh flex-col justify-center pt-18 pb-6 motion-safe:sticky lg:pb-24">
        <div data-middle className="mx-auto w-full max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-4">
            <GooeyTextReveal mode="scroll">
              <h2 className="text-title font-medium">
                Cut a video by its <Accent>words</Accent>
              </h2>
            </GooeyTextReveal>
            <p className="max-w-[38ch] text-lede text-muted-foreground">
              Find every pause and filler, then delete it like text. The picture and the sound follow.
            </p>
          </div>

          <p className="sr-only">
            {TAKE.map(({ say, cut }) => (
              <Fragment key={say}>{cut ? <del>{say}</del> : say} </Fragment>
            ))}
          </p>
          <p
            ref={spoken}
            aria-hidden
            className="relative mt-6 max-w-[30ch] text-[clamp(1.625rem,min(4.8vw,6.4svh),4.5rem)] leading-[1.14] font-medium tracking-[-0.03em] sm:mt-10"
          >
            {TAKE.map((piece, i) =>
              piece.say.split(" ").map((word, w) => (
                <Fragment key={`${i}-${w}`}>
                  <span data-word={i} className={cn("relative inline-block", piece.cut && "motion-reduce:text-muted-foreground")}>
                    {word}
                    {piece.cut && <span data-strike={i} className="absolute top-[56%] left-0 h-[0.09em] w-[calc(100%+0.25em)] origin-left bg-flare" />}
                  </span>{" "}
                </Fragment>
              )),
            )}
          </p>

          <div data-deck className="mt-20 sm:mt-28">
            <div aria-hidden className="relative">
              <div className="flex h-16 rounded-lg bg-card sm:h-24 lg:h-[clamp(5rem,12svh,7rem)]">
                {TAKE.map((piece, i) => (
                  <div key={piece.say} data-clip={i} style={{ width: `${percent(piece.seconds)}%` }} className={cn("shrink-0 px-px", piece.cut && "motion-reduce:hidden")}>
                    <div
                      className={cn(
                        "flex h-full items-center gap-0.5 overflow-hidden rounded-lg px-1.5 sm:gap-1 sm:px-3",
                        piece.cut ? "bg-flare/25 text-flare" : "bg-secondary text-foreground",
                      )}
                    >
                      {bars(i, Math.round(piece.seconds * 5)).map((h, b) => (
                        <span key={b} style={{ height: `${h}%` }} className="min-w-0 flex-1 rounded-full bg-current" />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div data-blade className="pointer-events-none absolute inset-0 motion-reduce:hidden">
                <div data-snip className="absolute -inset-y-2 left-0 origin-bottom sm:-inset-y-3">
                  <div className="h-full w-1 -translate-x-1/2 rounded-full bg-flare" />
                  <div className="absolute bottom-full left-0 -translate-x-[22%]">
                    <Cue mood="cutting" className="size-14 sm:size-20 lg:size-22" />
                  </div>
                </div>
              </div>
            </div>
            <p className="mt-4 font-mono text-sm text-muted-foreground tabular-nums sm:text-base">
              <span ref={clock} className="text-foreground">
                {AFTER.toFixed(1)}
              </span>{" "}
              of {BEFORE.toFixed(1)} seconds
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
