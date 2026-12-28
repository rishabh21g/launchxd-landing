"use client";

import { Slider } from "@base-ui/react/slider";
import { useState } from "react";
import { Viewfinder } from "@/components/brand";
import { still } from "@/lib/films";
import { cn } from "@/lib/utils";
import { at, type Build, cqw, Stage, Still } from "./finish-parts";
import type { Demos } from "./types";

const SAYINGS = ["Turn it", "Bigger, and orange", "Drop it in"];

const pointing: Build = (tl) => {
  const say = (i: number, from: number, to: number) =>
    tl
      .fromTo(`[data-say="${i}"]`, { autoAlpha: 0, y: cqw(2) }, { autoAlpha: 1, y: cqw(0), duration: 0.3, ease: "power3.out" }, from)
      .to(`[data-say="${i}"]`, { autoAlpha: 0, duration: 0.2 }, to);

  tl.set("[data-ball]", { scale: 0.6 }, 0)
    .set("[data-orange]", { opacity: 0 }, 0)
    .set("[data-finder]", { x: cqw(-30), scale: 0.68 }, 0);
  say(0, 0.3, 1.9);
  tl.to("[data-square]", { rotation: 45, duration: 0.6, ease: "back.out(2)" }, 0.9)
    .to("[data-finder]", { scale: 0.9, duration: 0.5, ease: "back.out(2)" }, 0.9)
    .to("[data-finder]", { x: cqw(0), scale: 0.68, duration: 0.45, ease: "power3.inOut" }, 1.9);
  say(1, 2.3, 4);
  tl.to("[data-ball]", { scale: 1, duration: 0.7, ease: "back.out(2.2)" }, 2.9)
    .to("[data-finder]", { scale: 1, duration: 0.7, ease: "back.out(2.2)" }, 2.9)
    .to("[data-orange]", { opacity: 1, duration: 0.25 }, 2.9)
    .to("[data-finder]", { x: cqw(30), scale: 0.68, duration: 0.45, ease: "power3.inOut" }, 4);
  say(2, 4.4, 6.5);
  tl.to("[data-triangle]", { y: cqw(-42), duration: 0.35, ease: "power2.in" }, 4.8)
    .to("[data-triangle]", { y: cqw(0), duration: 1, ease: "bounce.out" }, 5.2)
    .to("[data-square]", { rotation: 0, duration: 0.5, ease: "power3.inOut" }, 6.6)
    .to("[data-ball]", { scale: 0.6, duration: 0.5, ease: "power3.inOut" }, 6.6)
    .to("[data-orange]", { opacity: 0, duration: 0.5 }, 6.6)
    .to("[data-finder]", { x: cqw(-30), duration: 0.5, ease: "power3.inOut" }, 6.6);
};

/** Brackets pick a shape, a few words are said, and the shape does as asked. */
function PointAndSay() {
  return (
    <Stage build={pointing}>
      <div className="ground-ink absolute inset-[3cqw] overflow-hidden rounded-[2cqw] border" />
      <div data-square className="absolute rounded-[1.5cqw] bg-paper" style={at(20, 26, 15)} />
      <div data-ball className="absolute overflow-hidden rounded-full bg-paper" style={at(50, 26, 26)}>
        <div data-orange className="size-full bg-flare" />
      </div>
      <svg data-triangle viewBox="0 0 100 100" className="absolute fill-paper" style={at(80, 26, 16)}>
        <path d="M50 12 92 86H8Z" className="stroke-paper" strokeWidth="12" strokeLinejoin="round" />
      </svg>
      <div data-finder className="absolute [--corner:5cqw]" style={at(50, 26, 32)}>
        <Viewfinder />
      </div>
      {SAYINGS.map((words, i) => (
        <div key={words} data-say={i} className={cn("absolute inset-x-0 top-[47cqw] flex justify-center", i !== 1 && "opacity-0")}>
          <span className="rounded-full bg-paper px-[3cqw] py-[1.4cqw] text-[4.2cqw] leading-none font-medium text-ink">{words}</span>
        </div>
      ))}
    </Stage>
  );
}

const drifting: Build = (tl) => {
  tl.fromTo("[data-drift]", { xPercent: 0 }, { xPercent: 4, duration: 2, ease: "sine.out" })
    .to("[data-drift]", { xPercent: -4, duration: 4, ease: "sine.inOut" })
    .to("[data-drift]", { xPercent: 0, duration: 2, ease: "sine.in" })
    .fromTo("[data-played]", { scaleX: 0 }, { scaleX: 1, duration: 8, ease: "none" }, 0);
};

const hue = (n: number) => Math.round((n - 50) * 2.4);
const KNOBS = [
  { id: "colour", name: "Colour", min: 0, max: 100, step: 1, says: (n: number) => `Hue turned ${hue(n)} degrees` },
  { id: "zoom", name: "Zoom", min: 1, max: 2.4, step: 0.05, says: (n: number) => `${n.toFixed(2)} times` },
  { id: "caption", name: "Caption size", min: 4, max: 11, step: 0.5, says: (n: number) => `${Math.round(((n - 4) / 7) * 100)} percent` },
] as const;

/** A small film to set by hand. The sliders are real. */
function Controls() {
  const [values, setValues] = useState({ colour: 50, zoom: 1.2, caption: 7 });
  return (
    <Stage build={drifting} playable>
      <div className="absolute inset-0 flex items-center gap-[4cqw] p-[4cqw]">
        <div aria-hidden className="relative h-full min-w-0 flex-[1.8] overflow-hidden rounded-[2cqw] bg-ink">
          <div className="absolute inset-0" style={{ transform: `scale(${values.zoom})`, filter: `hue-rotate(${hue(values.colour)}deg)` }}>
            <div data-drift className="absolute -inset-[7%]">
              <Still src="/twilight.webp" />
            </div>
          </div>
          <p className="absolute inset-x-[2cqw] bottom-[5cqw] text-center leading-none whitespace-nowrap font-medium tracking-[-0.03em] text-paper" style={{ fontSize: cqw(values.caption) }}>
            Your call.
          </p>
          <div data-played className="absolute inset-x-0 bottom-0 h-[1cqw] origin-left bg-flare" style={{ transform: "scaleX(0.5)" }} />
        </div>
        <div className="grid min-w-0 flex-1 gap-[1.5cqw]">
          {KNOBS.map((knob) => (
            <Slider.Root
              key={knob.id}
              value={values[knob.id]}
              onValueChange={(value) => setValues((v) => ({ ...v, [knob.id]: value }))}
              min={knob.min}
              max={knob.max}
              step={knob.step}
              largeStep={(knob.max - knob.min) / 5}
              thumbAlignment="edge"
            >
              <Slider.Label className="text-[clamp(0.75rem,2.4cqw,1.125rem)] leading-none font-medium whitespace-nowrap">{knob.name}</Slider.Label>
              <Slider.Control className="flex h-9 w-full cursor-pointer touch-none items-center select-none @lg:h-11">
                <Slider.Track className="h-1 w-full rounded-full bg-muted-foreground/40">
                  <Slider.Indicator className="rounded-full bg-primary" />
                  <Slider.Thumb
                    getAriaValueText={(_, value) => knob.says(value)}
                    className="size-5 rounded-full bg-primary ring-ring ring-offset-2 ring-offset-background has-[:focus-visible]:ring-2 @lg:size-6"
                  />
                </Slider.Track>
              </Slider.Control>
            </Slider.Root>
          ))}
        </div>
      </div>
    </Stage>
  );
}

const styling: Build = (tl) => {
  tl.set("[data-sheet]", { x: cqw(-24), y: cqw(21), scale: 1, rotation: 0 }, 0)
    .set("[data-band]", { scaleX: 0, transformOrigin: "0% 50%" }, 0)
    .set("[data-styled]", { opacity: 0 }, 0)
    .to("[data-band]", { scaleX: 1, duration: 0.45, stagger: 0.08, ease: "power3.inOut" }, 0.5)
    .to("[data-sheet]", { x: cqw(0), duration: 0.8, ease: "power2.inOut" }, 1.4)
    .to("[data-sheet]", { y: cqw(0), scale: 0.3, duration: 0.8, ease: "back.inOut(1.4)" }, 1.4)
    .to("[data-sheet]", { rotation: 90, duration: 0.5, ease: "back.inOut(2)" }, 2.3)
    .to("[data-sheet]", { rotation: 180, x: cqw(24), y: cqw(21), scale: 1, duration: 0.75, ease: "power3.inOut" }, 2.9)
    .set("[data-styled]", { opacity: 1 }, 3.7)
    .set("[data-band]", { transformOrigin: "100% 50%" }, 3.7)
    .to("[data-band]", { scaleX: 0, duration: 0.45, stagger: 0.08, ease: "power3.inOut" }, 3.75)
    .to("[data-styled]", { opacity: 0, duration: 0.5 }, 6)
    .to({}, { duration: 0.2 });
};

function Styled({ src, className }: { src: string; className: string }) {
  return (
    <>
      <Still src={src} className={cn("contrast-125 grayscale", className)} />
      <div className="absolute inset-0 bg-flare mix-blend-multiply" />
      <p className="absolute bottom-[2.5cqw] left-[3cqw] font-heading font-medium text-[7cqw] leading-none text-paper">Hello.</p>
    </>
  );
}

/** One clip's look folds into a swatch, and unfolds on the next clip. */
function StylesAndTaste() {
  const face = "origin-[90%_35%] scale-190 object-right";
  return (
    <Stage build={styling}>
      <div className="absolute isolate overflow-hidden rounded-[1.5cqw] bg-ink" style={at(26, 36, 42, 30)}>
        <Styled src={still("deepline")} className="object-top" />
      </div>
      <div className="absolute isolate overflow-hidden rounded-[1.5cqw] bg-ink" style={at(74, 36, 42, 30)}>
        <Still src={still("onehand")} className={face} />
        <p className="absolute bottom-[3cqw] left-[3cqw] rounded-[0.6cqw] bg-ink px-[1.2cqw] py-[0.8cqw] text-[3.4cqw] leading-none text-paper">Hello.</p>
        <div data-styled className="absolute inset-0 isolate bg-ink">
          <Styled src={still("onehand")} className={face} />
        </div>
      </div>
      <div data-sheet className="absolute flex flex-col overflow-hidden rounded-[1.5cqw]" style={{ ...at(50, 15, 42, 30), transform: "scale(0.3)" }}>
        {["bg-flare", "bg-paper", "bg-ink", ""].map((tone, i) => (
          <div key={i} data-band className={cn("relative flex-1 overflow-hidden", tone)}>
            {!tone && <Still src="/twilight.webp" />}
          </div>
        ))}
      </div>
    </Stage>
  );
}

export const change: Demos = {
  "point-and-say": PointAndSay,
  controls: Controls,
  "styles-and-taste": StylesAndTaste,
};
