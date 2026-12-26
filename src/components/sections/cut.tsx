"use client";

import { useRef } from "react";
import { Accent } from "@/components/brand";
import { GooeyTextReveal } from "@/components/ui/gooey-text-reveal";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";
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
const bars = (piece: number, n: number) =>
  Array.from({ length: n }, (_, i) => Math.round(28 + 62 * Math.abs(Math.sin(piece * 2.1 + i * 1.7) * Math.cos(i * 0.6 + piece))));

/** Scrolling cuts the filler out of a take: struck through in the words, gone from the timeline. */
export function Cut() {
  const root = useRef<HTMLElement>(null);
  const clock = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION, () => {
        const time = { left: BEFORE };
        const show = () => {
          if (clock.current) clock.current.textContent = time.left.toFixed(1);
        };
        show();
        const tl = gsap.timeline({
          defaults: { ease: "power1.inOut" },
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.5 },
        });
        TAKE.forEach((piece, i) => {
          if (!piece.cut) return;
          const at = tl.duration() + 0.15;
          tl.fromTo(`[data-strike="${i}"]`, { backgroundSize: "0% 0.08em" }, { backgroundSize: "100% 0.08em", duration: 0.5 }, at)
            .fromTo(`[data-strike="${i}"]`, { color: "var(--paper)" }, { color: "#6c757b", duration: 0.3 }, at + 0.35)
            .fromTo(`[data-clip="${i}"]`, { flexGrow: piece.seconds, opacity: 1 }, { flexGrow: 0, opacity: 0, duration: 0.6 }, at + 0.4)
            .to("[data-rest]", { flexGrow: `+=${piece.seconds}`, duration: 0.6 }, at + 0.4)
            .to(
              time,
              {
                left: `-=${piece.seconds}`,
                duration: 0.6,
                onUpdate: show,
              },
              at + 0.4,
            );
        });
        tl.to({}, { duration: 0.4 });
      });
    },
    { scope: root },
  );

  return (
    <section id="cut" ref={root} className="relative motion-safe:h-[260svh]">
      <div className="gutter top-0 flex min-h-svh flex-col justify-center pt-16 pb-28 motion-safe:sticky">
        <div className="mx-auto w-full max-w-7xl">
          <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-5">
            <GooeyTextReveal mode="scroll">
              <h2 className="text-title font-medium">
                Cut a video by its <Accent>words</Accent>
              </h2>
            </GooeyTextReveal>
            <p className="max-w-[38ch] text-lede text-muted-foreground">
              Find every pause and filler, then delete it like text. The picture and the sound follow.
            </p>
          </div>

          <p className="mt-12 max-w-[27ch] text-[clamp(1.625rem,4.2vw,3.5rem)] leading-[1.22] font-medium tracking-[-0.025em] sm:mt-16">
            {TAKE.map((piece, i) => (
              <span key={piece.say}>
                <span
                  data-strike={piece.cut ? i : undefined}
                  className={cn(
                    piece.cut &&
                      "box-decoration-clone bg-[linear-gradient(var(--flare),var(--flare))] bg-[length:100%_0.08em] bg-[position:0_55%] bg-no-repeat text-[#6c757b]",
                  )}
                >
                  {piece.say}
                </span>{" "}
              </span>
            ))}
          </p>

          <div className="mt-12 sm:mt-16">
            <div aria-hidden className="flex h-16 sm:h-20">
              {TAKE.map((piece, i) => (
                <div
                  key={piece.say}
                  data-clip={i}
                  style={{ flexGrow: piece.seconds }}
                  className={cn("min-w-0 basis-0 overflow-hidden px-px", piece.cut && "motion-reduce:hidden")}
                >
                  <div className={cn("flex h-full items-center gap-px overflow-hidden rounded-md px-1 sm:gap-[3px] sm:px-2", piece.cut ? "bg-flare/25 text-flare" : "bg-secondary text-foreground/70")}>
                    {bars(i, Math.round(piece.seconds * 9)).map((h, b) => (
                      <span key={b} style={{ height: `${h}%` }} className="w-0.5 flex-1 rounded-full bg-current" />
                    ))}
                  </div>
                </div>
              ))}
              <div data-rest style={{ flexGrow: 0 }} className="basis-0" />
            </div>
            <p className="mt-3 font-mono text-sm text-muted-foreground tabular-nums">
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
