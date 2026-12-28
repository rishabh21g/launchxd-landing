"use client";

import { Check } from "lucide-react";
import { still } from "@/lib/films";
import { cn } from "@/lib/utils";
import { at, type Build, cqw, Stage, Still } from "./finish-parts";
import type { Demos } from "./types";

const WIDE = 88;

const grading: Build = (tl) => {
  tl.set("[data-good]", { opacity: 0 }, 0)
    .set("[data-ok]", { scale: 0 }, 0)
    .set("[data-graded]", { clipPath: "inset(0% 100% 0% 0%)" }, 0)
    .set("[data-line]", { x: cqw(-WIDE / 2), opacity: 1 }, 0)
    // the first picture is corrected as the line goes over it
    .to("[data-graded]", { clipPath: "inset(0% 0% 0% 0%)", duration: 1.8, ease: "power2.inOut" }, 0.7)
    .to("[data-line]", { x: cqw(WIDE / 2), duration: 1.8, ease: "power2.inOut" }, 0.7)
    // the second is measured too, and left as it is
    .to("[data-good]", { opacity: 1, duration: 0.4 }, 3.6)
    .to("[data-line]", { x: cqw(-WIDE / 2), duration: 1.6, ease: "power2.inOut" }, 4.1)
    .to("[data-line]", { opacity: 0, duration: 0.2 }, 5.7)
    .to("[data-ok]", { scale: 1, duration: 0.5, ease: "back.out(2.5)" }, 5.7)
    .to("[data-ok]", { scale: 0, duration: 0.3, ease: "power3.in" }, 7.2)
    .to({}, { duration: 0.2 });
};

/** A flat, yellow picture is put right. A good one is looked at, and left alone. */
function Colour() {
  return (
    <Stage build={grading}>
      <div className="absolute overflow-hidden rounded-[1.6cqw] bg-ink" style={at(50, 31.25, WIDE, 49.5)}>
        <div className="absolute inset-0 [filter:sepia(0.65)_contrast(0.7)_brightness(0.8)]">
          <Still src="/twilight.webp" />
        </div>
        <div data-graded className="absolute inset-0" style={{ clipPath: "inset(0% 0% 0% 50%)" }}>
          <Still src="/twilight.webp" />
        </div>
        <div data-good className="absolute inset-0 opacity-0">
          <Still src={still("homy")} />
        </div>
      </div>
      <div data-line className="absolute rounded-full bg-flare" style={at(50, 31.25, 0.9, 54)} />
      <div data-ok className="absolute flex items-center justify-center rounded-full bg-primary text-primary-foreground" style={{ ...at(50, 31.25, 15), transform: "scale(0)" }}>
        <Check className="size-[9cqw]" strokeWidth={3} />
      </div>
    </Stage>
  );
}

/** Three ways to say one thing: a face, a word and a thing. */
const IDEAS = ["face", "word", "thing"] as const;
const row = (i: number) => 19 + i * 31;
/** The chosen one again, in the shapes it is posted in. */
const SHAPES = [
  { x: 27, w: 44, h: 24.75 },
  { x: 61, w: 16, h: 28.4 },
  { x: 84, w: 22, h: 22 },
];

function Idea({ kind }: { kind: (typeof IDEAS)[number] }) {
  if (kind === "word") return <span className="absolute inset-0 flex items-center justify-center bg-flare font-heading font-medium text-[9cqw] leading-none text-ink">Now</span>;
  return <Still src={still(kind === "face" ? "onehand" : "homy")} />;
}

const choosing: Build = (tl) => {
  tl.set("[data-shape]", { opacity: 0, scale: 0.5 }, 0)
    .fromTo("[data-idea]", { y: cqw(6), opacity: 0, scale: 1 }, { y: cqw(0), opacity: 1, duration: 0.5, ease: "back.out(1.7)", stagger: 0.18 }, 0.2)
    .to('[data-idea="1"]', { scale: 1.14, duration: 0.4, ease: "back.out(2.5)" }, 1.8)
    .to('[data-idea="0"], [data-idea="2"]', { opacity: 0.25, duration: 0.3 }, 1.8)
    .to("[data-idea]", { opacity: 0, duration: 0.3 }, 3)
    .to("[data-shape]", { opacity: 1, scale: 1, duration: 0.55, ease: "back.out(1.7)", stagger: 0.14 }, 3.1)
    .to("[data-shape]", { opacity: 0, scale: 0.8, duration: 0.3 }, 6.2)
    .to({}, { duration: 0.2 });
};

/** Three ideas are shown, one is chosen, and it is laid out again for every size. */
function Thumbnails() {
  return (
    <Stage build={choosing}>
      {IDEAS.map((kind, i) => (
        <div key={kind} data-idea={i} className={cn("absolute overflow-hidden rounded-[1.4cqw] border bg-ink", i === 1 && "z-10")} style={at(row(i), 31.25, 29, 16.3)}>
          <Idea kind={kind} />
        </div>
      ))}
      {SHAPES.map(({ x, w, h }) => (
        <div key={x} data-shape className="absolute flex items-center justify-center rounded-[1.4cqw] bg-flare font-heading font-medium leading-none text-ink opacity-0" style={{ ...at(x, 31.25, w, h), fontSize: cqw(w > 30 ? 15 : w > 20 ? 8 : 6.2) }}>
          Now
        </div>
      ))}
    </Stage>
  );
}

export const picture: Demos = {
  colour: Colour,
  thumbnails: Thumbnails,
};
