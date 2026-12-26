"use client";

import { Fragment } from "react";
import { Viewfinder } from "@/components/brand";
import { Cue } from "@/components/cue/cue";
import { cn } from "@/lib/utils";
import { box, cqw, onAnyGround, Stage, Still, useLoop, Wave } from "./make-parts";
import type { Demos } from "./types";

const BRIEF = [
  { before: "A", word: "blue", after: "sky,", film: "homy" },
  { before: "a", word: "yellow", after: "hello,", film: "onehand" },
  { before: "an", word: "orange", after: "end.", film: "launchxd-trailer" },
];
const SHOT = { x: 6, y: 39, step: 29.6, w: 28.8, h: 16.2 };

/** The colours in a sentence jump out of it and become the scenes they name. */
function LaunchFilms() {
  const { root } = useLoop((tl, stage) => {
    const frame = stage.getBoundingClientRect();
    const unit = frame.width / 100 || 1;
    const top = frame.top + frame.height / 2 - 31.25 * unit;

    const words = BRIEF.map((_, i) => stage.querySelector(`[data-word="${i}"]`)?.getBoundingClientRect());

    tl.fromTo("[data-say]", { opacity: 0, y: "1.5cqw" }, { opacity: 1, y: "0cqw", duration: 0.35, stagger: 0.12 }, 0.1);
    BRIEF.forEach((_, i) => {
      const at = 1.5 + i * 0.55;
      const word = words[i];
      const shot = `[data-shot="${i}"]`;
      const from = word ? { x: (word.left - frame.left) / unit - SHOT.x - i * SHOT.step, y: (word.top - top) / unit - SHOT.y, w: word.width / unit, h: word.height / unit } : { x: 0, y: -20, w: 20, h: 9 };
      tl.fromTo(`[data-mark="${i}"]`, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.3, ease: "power2.inOut" }, at)
        .fromTo(shot, { opacity: 0 }, { opacity: 1, duration: 0.12, ease: "none" }, at + 0.3)
        .fromTo(shot, { x: cqw(from.x), scaleX: from.w / SHOT.w }, { x: "0cqw", scaleX: 1, duration: 0.8, ease: "power2.inOut" }, at + 0.3)
        .fromTo(shot, { y: cqw(from.y), scaleY: from.h / SHOT.h }, { y: "0cqw", scaleY: 1, duration: 0.8, ease: "back.inOut(1.3)" }, at + 0.3);
    });
    tl.fromTo("[data-cue]", { rotation: -8 }, { rotation: 8, duration: 0.55, ease: "sine.inOut", repeat: 3, yoyo: true }, 1.5)
      .fromTo("[data-head]", { opacity: 0 }, { opacity: 1, duration: 0.15 }, 3.7)
      .fromTo("[data-head]", { x: "0cqw" }, { x: "88cqw", duration: 2.1, ease: "none" }, 3.8);
    BRIEF.forEach((_, i) => tl.to(`[data-shot="${i}"]`, { y: "-1.8cqw", duration: 0.18, repeat: 1, yoyo: true, ease: "sine.out" }, 3.85 + i * 0.7));
    tl.to("[data-head]", { opacity: 0, duration: 0.2 }, 5.9).to("[data-say], [data-shot]", { opacity: 0, duration: 0.4, ease: "none" }, 6.5);
  });

  return (
    <Stage ref={root}>
      <p style={box(6, 5)} className="text-[9cqw] leading-[1.17] font-medium tracking-[-0.035em] whitespace-nowrap">
        {BRIEF.map(({ before, word, after }, i) => (
          <span key={word} className="block">
            <span data-say className="inline-block">
              {before}
            </span>{" "}
            <span data-say className="inline-block">
              <span data-word={i} className="relative inline-block px-[1cqw]">
                {word}
                <span data-mark={i} className="absolute inset-0 rounded-[1cqw] bg-primary px-[1cqw] text-primary-foreground">
                  {word}
                </span>
              </span>
            </span>{" "}
            <span data-say className="inline-block">
              {after}
            </span>
          </span>
        ))}
      </p>
      <div data-cue style={{ ...box(72, 9, 20, 20), ...onAnyGround }}>
        <Cue mood="listening" className="size-full" />
      </div>
      {BRIEF.map(({ film }, i) => (
        <div key={film} data-shot={i} style={box(SHOT.x + i * SHOT.step, SHOT.y, SHOT.w, SHOT.h)} className="origin-top-left overflow-hidden rounded-[1.2cqw] ring-1 ring-foreground/15">
          <Still slug={film} />
        </div>
      ))}
      <div data-head style={box(6, 37, 0.6, 20)} className="-ml-[0.3cqw] rounded-full bg-foreground opacity-0" />
    </Stage>
  );
}

const RHYTHM = [8, 4, 13, 3, 12];
const CUTS = RHYTHM.map((_, i) => RHYTHM.slice(0, i).reduce((a, b) => a + b, 0));
const LENGTH = 40;
const CHIPS = ["bg-flare", "bg-ink", "bg-paper"];

/** A clip's rhythm and colours cross over to a new clip. Its pictures stay behind. */
function Inspiration() {
  const { root } = useLoop((tl) => {
    /** both clips are cut at the same moments, because the bars say so */
    const play = (at: number, seconds: number, heads: string) => {
      tl.set(heads, { opacity: 1 }, at)
        .fromTo(heads, { x: "0cqw" }, { x: cqw(LENGTH), duration: seconds, ease: "none", immediateRender: false }, at)
        .set(heads, { opacity: 0 }, at + seconds);
      CUTS.forEach((cut, i) => tl.set("[data-source]", { scale: [1, 1.7, 1.2, 2.3, 1.45][i], rotation: [0, 0, -8, 0, 6][i] }, at + (cut / LENGTH) * seconds));
    };
    tl.set("[data-new]", { opacity: 0 }, 0);
    play(0.2, 1.5, "[data-head=old]");
    tl.fromTo("[data-beat]", { x: "-48cqw" }, { x: "0cqw", duration: 0.9, stagger: 0.08, ease: "power2.inOut" }, 1.9)
      .fromTo("[data-beat]", { y: "-20.5cqw" }, { y: "0cqw", duration: 0.9, stagger: 0.08, ease: "back.in(1.6)" }, 1.9)
      .fromTo("[data-chip]", { x: "-46cqw" }, { x: "0cqw", duration: 0.9, stagger: 0.1, ease: "power1.inOut" }, 2.2)
      .fromTo("[data-chip]", { y: "26cqw" }, { y: "0cqw", duration: 0.9, stagger: 0.1, ease: "back.out(2.4)" }, 2.2)
      .fromTo("[data-chip]", { rotation: -180 }, { rotation: 0, duration: 0.9, stagger: 0.1 }, 2.2);
    play(3.4, 2.8, "[data-head]");
    CUTS.forEach((cut, i) => {
      const at = 3.4 + (cut / LENGTH) * 2.8;
      tl.set(`[data-new="${i}"]`, { opacity: 1 }, at).fromTo(`[data-new="${i}"] [data-art]`, { scale: 0.7 }, { scale: 1, duration: 0.5, ease: "back.out(2)" }, at);
    });
    tl.to("[data-new], [data-chip], [data-beat]", { opacity: 0, duration: 0.35, ease: "none" }, 7);
  });

  return (
    <Stage ref={root}>
      <div style={box(5, 6, LENGTH, 22.5)} className="overflow-hidden rounded-[1.4cqw] ring-1 ring-foreground/15">
        <div data-source className="absolute inset-0">
          <Still slug="launchxd-trailer" />
        </div>
      </div>
      <Beats x={5} y={30.5} className="bg-foreground/20" />
      <div data-head="old" style={box(5, 29.5, 0.6, 6)} className="rounded-full bg-foreground opacity-0" />
      {CHIPS.map((colour, i) => (
        <Fragment key={colour}>
          <span style={box(5 + i * 7, 39, 5.5, 5.5)} className="rounded-full border-[0.4cqw] border-foreground/20" />
          <span data-chip style={box(51 + i * 7, 13, 5.5, 5.5)} className={cn("rounded-full ring-1 ring-foreground/25", colour)} />
        </Fragment>
      ))}

      <div style={box(51, 21.5, 44, 27.5)} className="overflow-hidden rounded-[1.4cqw] bg-card ring-1 ring-foreground/15">
        <Art i={0} className="bg-paper">
          <span style={box(12, 3.7, 20, 20)} className="rounded-full bg-ink" />
        </Art>
        <Art i={1} className="bg-flare">
          <span style={box(8, 9, 28, 9)} className="-rotate-12 rounded-full bg-paper" />
        </Art>
        <Art i={2} className="bg-ink">
          {[9, 20, 14, 24].map((h, i) => (
            <span key={h} style={box(7 + i * 8, 27.5 - h, 6, h)} className={cn("rounded-t-full", i === 1 ? "bg-flare" : "bg-paper")} />
          ))}
        </Art>
        <Art i={3} className="bg-paper">
          <span style={box(4, 9.5, 36, 36)} className="rounded-full bg-flare" />
        </Art>
        <Art i={4} className="bg-ink">
          <span style={box(20, -5, 30, 30)} className="rounded-full bg-flare" />
          <span style={box(6, 12, 11, 11)} className="rounded-full bg-paper" />
          <span style={box(0, 23, 44, 5)} className="bg-paper" />
        </Art>
      </div>
      <Beats x={53} y={51} beat className="bg-primary" />
      <div data-head="new" style={box(53, 50, 0.6, 6)} className="rounded-full bg-foreground opacity-0" />
    </Stage>
  );
}

function Beats({ x, y, beat, className }: { x: number; y: number; beat?: boolean; className: string }) {
  return RHYTHM.map((width, i) => <span key={i} data-beat={beat ? i : undefined} style={box(x + CUTS[i], y, width - 0.8, 4)} className={cn("rounded-[0.8cqw]", className)} />);
}

function Art({ i, className, children }: { i: number; className: string; children: React.ReactNode }) {
  return (
    <div data-new={i} className={cn("absolute inset-0 overflow-hidden", className)}>
      <div data-art className="absolute inset-0">
        {children}
      </div>
    </div>
  );
}

const PAGE_LINES = [30, 27, 31, 18];

/** Brackets take hold of a page's headline and picture, and carry them into a frame of the film. */
function YourPages() {
  const { root } = useLoop((tl) => {
    const lift = (what: string, at: number, from: { x: number; y: number; scale: number; tilt: number }) => {
      tl.fromTo(`${what} [data-grip]`, { opacity: 0, scale: 1.35 }, { opacity: 1, scale: 1, duration: 0.45, ease: "back.out(2)" }, at)
        .fromTo(what, { x: cqw(from.x), scale: from.scale }, { x: "0cqw", scale: 1, duration: 1, ease: "power2.inOut" }, at + 0.55)
        .fromTo(what, { y: cqw(from.y) }, { y: "0cqw", duration: 1, ease: "back.inOut(1.5)" }, at + 0.55)
        .to(what, { rotation: from.tilt, duration: 0.5, ease: "sine.inOut", repeat: 1, yoyo: true }, at + 0.55)
        .to(`${what} [data-grip]`, { opacity: 0, scale: 1.2, duration: 0.3 }, at + 1.7);
    };
    tl.fromTo("[data-page]", { y: "14cqw" }, { y: "0cqw", duration: 0.9 }, 0).fromTo("[data-copy]", { opacity: 0 }, { opacity: 1, duration: 0.01 }, 0.95);
    lift("[data-copy=headline]", 1, { x: -43, y: -17.5, scale: 0.75, tilt: -5 });
    lift("[data-copy=picture]", 2.1, { x: -43, y: 14, scale: 0.8, tilt: 4 });
    tl.fromTo("[data-cue]", { yPercent: -85 }, { yPercent: 0, duration: 0.5, ease: "back.out(2)" }, 3.9)
      .fromTo("[data-glow]", { scale: 0.4, svgOrigin: "47 17" }, { scale: 1, svgOrigin: "47 17", duration: 0.8, ease: "back.out(2)" }, 3.8)
      .to("[data-copy]", { opacity: 0, duration: 0.35, ease: "none" }, 6)
      .to("[data-cue]", { yPercent: -85, duration: 0.35, ease: "power2.in" }, 6);
  });

  return (
    <Stage ref={root}>
      <div data-page style={box(5, 6, 40, 64)} className="rounded-[1.6cqw] border bg-secondary">
        <span style={box(4, 3, 3, 3)} className="rounded-full bg-foreground" />
        <span style={box(25, 4, 4.5, 1)} className="rounded-full bg-foreground/25" />
        <span style={box(31, 4, 4.5, 1)} className="rounded-full bg-foreground/25" />
        <p style={box(4, 9)} className="text-[4.35cqw] leading-[1.05] font-medium tracking-[-0.03em] whitespace-nowrap opacity-45">
          Light that
          <br />
          follows you.
        </p>
        <div style={box(4, 21, 31.2, 13.6)} className="overflow-hidden rounded-[1cqw] bg-foreground/15 text-foreground/30">
          <Lamp />
        </div>
        {PAGE_LINES.map((width, i) => (
          <span key={width} style={box(4, 38 + i * 3.4, width, 1.2)} className="rounded-full bg-foreground/15" />
        ))}
      </div>

      <div style={{ ...box(80, 40.5, 15, 15), ...onAnyGround }} data-cue>
        <Cue mood="showing" brackets={false} className="size-full" />
      </div>
      <div style={box(49, 8, 46, 36)} className="rounded-[1.6cqw] bg-card ring-[0.5cqw] ring-foreground" />
      <div data-copy="picture" style={{ ...box(52.5, 13, 39, 17), ...onAnyGround }} className="origin-top-left">
        <div className="absolute inset-0 overflow-hidden rounded-[1cqw] bg-primary text-primary-foreground">
          <Lamp glow />
        </div>
        <Grip />
      </div>
      <div data-copy="headline" style={{ ...box(52, 32.5), ...onAnyGround }} className="origin-top-left">
        <p className="text-[5.8cqw] leading-[0.95] font-medium tracking-[-0.03em] whitespace-nowrap">
          Light that
          <br />
          follows you.
        </p>
        <Grip />
      </div>
    </Stage>
  );
}

function Grip() {
  return (
    <div data-grip className="absolute -inset-[1.6cqw] opacity-0">
      <Viewfinder className="[--corner:3cqw]" />
    </div>
  );
}

function Lamp({ glow }: { glow?: boolean }) {
  return (
    <svg viewBox="0 0 78 34" className="absolute inset-0 size-full" fill="currentColor">
      <circle data-glow={glow || undefined} cx="47" cy="17" r="13" opacity="0.25" />
      <circle cx="47" cy="17" r="5" />
      <path d="M22 34V14a7 7 0 0 1 7-7h11a7 7 0 0 1 7 7" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M36 17a11 11 0 0 1 22 0Z" />
    </svg>
  );
}

/** Type that does what it says: it comes softly, then all at once. */
function MotionAndType() {
  const { root } = useLoop((tl) => {
    tl.fromTo("[data-soft]", { opacity: 0 }, { opacity: 1, duration: 0.9, stagger: 0.1, ease: "sine.inOut" }, 0)
      .fromTo("[data-soft]", { y: "4cqw", rotation: 14 }, { y: "0cqw", rotation: 0, duration: 1.3, stagger: 0.1, ease: "sine.out" }, 0)
      .fromTo("[data-then]", { opacity: 0, x: "-7cqw" }, { opacity: 1, x: "0cqw", duration: 0.7 }, 1.3)
      .fromTo("[data-stop]", { opacity: 0 }, { opacity: 1, duration: 0.05 }, 1.5)
      .fromTo("[data-stop]", { y: "-60cqw" }, { y: "-46cqw", duration: 0.4, ease: "power2.in" }, 1.5)
      .fromTo("[data-stop]", { x: "-23cqw" }, { x: "-19.5cqw", duration: 0.4, ease: "none" }, 1.5)
      .to("[data-then]", { y: "1cqw", duration: 0.08, repeat: 1, yoyo: true, ease: "sine.out" }, 1.9)
      .to("[data-stop]", { x: "0cqw", duration: 0.85, ease: "none" }, 1.9)
      .to("[data-stop]", { y: "-52cqw", duration: 0.35, ease: "power2.out" }, 1.9)
      .to("[data-stop]", { y: "0cqw", duration: 0.5, ease: "power2.in" }, 2.25)
      .to("[data-stop]", { scaleX: 1.5, scaleY: 0.55, duration: 0.07, repeat: 1, yoyo: true }, 2.75)
      .fromTo("[data-loud]", { yPercent: 125 }, { yPercent: 0, duration: 0.55, ease: "back.out(1.7)", stagger: { each: 0.018, from: "end" } }, 2.75)
      .fromTo("[data-loud]", { scaleY: 1.7 }, { scaleY: 1, duration: 0.8, ease: "elastic.out(1, 0.5)", stagger: { each: 0.018, from: "end" } }, 2.8)
      .to("[data-quiet]", { y: "-2.2cqw", duration: 0.13, repeat: 1, yoyo: true, ease: "power2.out" }, 2.85)
      .to("[data-soft]", { y: "-0.9cqw", duration: 0.5, stagger: 0.07, repeat: 1, yoyo: true, ease: "sine.inOut" }, 3.9)
      .to("[data-loud]", { yPercent: 125, duration: 0.45, stagger: 0.025, ease: "power3.in" }, 5.4)
      .to("[data-stop]", { y: "16cqw", duration: 0.4, ease: "power2.in" }, 5.75)
      .to("[data-soft], [data-then]", { opacity: 0, duration: 0.5, stagger: 0.04, ease: "sine.in" }, 5.5);
  });

  return (
    <Stage ref={root}>
      <p data-quiet style={box(6, 2.5)} className="font-serif text-[14cqw] leading-none tracking-[-0.03em] whitespace-nowrap italic">
        <Letters text="softly," name="data-soft" />
      </p>
      <p data-then style={box(62, 8.5)} className="text-[6cqw] leading-none font-medium tracking-[-0.03em]">
        then
      </p>
      <p style={box(5, 17.5)} className="overflow-hidden pr-[2cqw] text-[23cqw] leading-[0.92] font-semibold tracking-[-0.055em] whitespace-pre">
        <Letters text="all at" name="data-loud" />
      </p>
      <p style={{ ...box(0, 36.5), left: "auto", right: "13cqw" }} className="overflow-hidden pr-[1.5cqw] text-[23cqw] leading-[0.92] font-semibold tracking-[-0.055em] whitespace-pre">
        <Letters text="once" name="data-loud" />
      </p>
      <span data-stop style={box(88, 50, 5, 5)} className="origin-bottom rounded-full bg-primary" />
    </Stage>
  );
}

function Letters({ text, name }: { text: string; name: "data-soft" | "data-loud" }) {
  return [...text].map((letter, i) => (
    <span key={i} {...{ [name]: "" }} className="inline-block origin-bottom whitespace-pre">
      {letter}
    </span>
  ));
}

const DOUBT = ["I nearly", "didn't", "post it."];

/** Someone talks. Each word lands beside them as it is said, and the frame punches in for the good line. */
function TalkingHead() {
  const { root } = useLoop((tl) => {
    const speak = (at: number, tilt: number) =>
      tl
        .to("[data-mouth]", { scaleY: 1, duration: 0.09, repeat: 3, yoyo: true, ease: "sine.inOut" }, at)
        .to("[data-face]", { rotation: tilt, y: 1.4, duration: 0.16, ease: "power2.out" }, at)
        .to("[data-face]", { y: 0, duration: 0.25, ease: "sine.inOut" }, at + 0.16)
        .fromTo("[data-bar]", { scaleY: 0.25 }, { scaleY: 1, duration: 0.12, stagger: { each: 0.008, from: "center" }, repeat: 1, yoyo: true, ease: "sine.out", immediateRender: false }, at);

    tl.set("[data-mouth]", { scaleY: 0.25, svgOrigin: "42 54.5" }, 0).set("[data-face]", { rotation: 0, svgOrigin: "42 70" }, 0).set("[data-bar]", { scaleY: 0.25 }, 0).set("[data-figure]", { scale: 1 }, 0).set("[data-turn]", { opacity: 0 }, 0);
    DOUBT.forEach((_, i) => {
      const at = 0.4 + i * 0.6;
      speak(at, i % 2 ? 3 : -3);
      tl.fromTo(`[data-doubt="${i}"]`, { opacity: 0 }, { opacity: 1, duration: 0.08 }, at).fromTo(`[data-doubt="${i}"]`, { x: "-9cqw", scale: 0.8 }, { x: "0cqw", scale: 1, duration: 0.4, ease: "back.out(2)" }, at);
    });
    tl.to("[data-lid]", { scaleY: 0.1, svgOrigin: "42 43", duration: 0.08, repeat: 1, yoyo: true }, 2.4)
      .to("[data-doubt]", { opacity: 0, duration: 0.12, ease: "none" }, 2.8)
      .set("[data-figure]", { scale: 1.32 }, 2.9)
      .to("[data-figure]", { scale: 1.4, duration: 3, ease: "none" }, 2.95);
    speak(2.9, 0);
    speak(3.5, 4);
    tl.set("[data-turn='0']", { opacity: 1 }, 2.9)
      .fromTo("[data-turn='0']", { y: "3cqw" }, { y: "0cqw", duration: 0.35 }, 2.9)
      .set("[data-turn='1']", { opacity: 1 }, 3.5)
      .fromTo("[data-turn='1']", { scale: 1.7, rotation: 5 }, { scale: 1, rotation: -3, duration: 0.45, ease: "back.out(1.6)" }, 3.5)
      .to("[data-turn]", { opacity: 0, duration: 0.3, ease: "none" }, 6);
  });

  return (
    <Stage ref={root}>
      <div style={box(5, 6, 42, 50.5)} className="overflow-hidden rounded-[2.4cqw] bg-primary">
        <svg data-figure viewBox="0 0 84 101" className="absolute inset-0 size-full scale-[1.4]" style={{ transformOrigin: "50% 42%" }}>
          <g fill="var(--primary-foreground)" stroke="var(--primary-foreground)" strokeWidth="2.4" strokeLinejoin="round">
            <path d="M8 104c0-19 12-26 26-28h16c14 2 26 9 26 28Z" />
            <g data-face>
              <g fill="var(--primary)">
                <path d="M35 58v14a7 7 0 0 0 14 0V58Z" />
                <rect x="25" y="22" width="34" height="43" rx="17" />
              </g>
              <path d="M23 40c-4-18 7-27 20-27 14 0 22 10 18 27-3-8-8-11-14-11-9 0-19 1-24 11Z" />
              <g data-lid stroke="none">
                <circle cx="35.5" cy="43" r="2" />
                <circle cx="48.5" cy="43" r="2" />
              </g>
              <ellipse data-mouth cx="42" cy="54.5" rx="4" ry="2.6" stroke="none" />
            </g>
          </g>
        </svg>
      </div>
      {DOUBT.map((words, i) => (
        <p key={words} data-doubt={i} style={box(52, 7 + i * 11)} className="origin-left text-[10cqw] leading-none font-medium tracking-[-0.04em] whitespace-nowrap opacity-0">
          {words}
        </p>
      ))}
      <p data-turn="0" style={box(52, 8)} className="font-serif text-[11cqw] leading-none tracking-[-0.03em] italic">
        Then
      </p>
      <p data-turn="1" style={{ ...box(51.5, 21.5), transform: "rotate(-3deg)" }} className="rounded-[1.6cqw] bg-foreground px-[2.4cqw] pt-[1cqw] pb-[2cqw] text-[15cqw] leading-none font-semibold tracking-[-0.05em] whitespace-nowrap text-background">
        I did.
      </p>
      <Wave n={26} seed={2} style={box(52, 46.5, 43, 10)} />
    </Stage>
  );
}

export const make: Demos = {
  "launch-films": LaunchFilms,
  inspiration: Inspiration,
  "your-pages": YourPages,
  "motion-and-type": MotionAndType,
  "talking-head": TalkingHead,
};
