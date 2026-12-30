"use client";

import { Check, FileText } from "lucide-react";
import { Cover } from "@/components/app/covers";
import { Cue } from "@/components/cue/cue";
import { cn } from "@/lib/utils";
import { at, type Build, cqw, Stage, Still } from "./finish-parts";
import type { Demos } from "./types";

/** Where the clips are in the long video, and where each comes out, in cqw. */
const CLIPS = [
  { from: 18, width: 11, to: 22, cover: "question" },
  { from: 47, width: 14, to: 50, cover: "sound" },
  { from: 77, width: 9, to: 78, cover: "words" },
] as const;

const clipping: Build = (tl) => {
  tl.set("[data-clip]", { opacity: 0 }, 0).fromTo("[data-head]", { x: cqw(-44) }, { x: cqw(44), duration: 2.6, ease: "none" }, 0.2);
  CLIPS.forEach(({ from, to }, i) => {
    const t = 0.2 + ((from - 6) / 88) * 2.6;
    tl.fromTo(`[data-part="${i}"]`, { scaleY: 0.4, opacity: 0 }, { scaleY: 1, opacity: 1, duration: 0.35, ease: "back.out(2)" }, t).fromTo(
      `[data-clip="${i}"]`,
      { x: cqw(from - to), y: cqw(-24), scale: 0.3, opacity: 0 },
      { x: cqw(0), y: cqw(0), scale: 1, opacity: 1, duration: 0.8, ease: "back.out(1.3)" },
      t + 0.25,
    );
  });
  tl.to("[data-clip], [data-part]", { opacity: 0, duration: 0.35 }, 5.8);
};

/** The playhead runs over a long talk, and the good parts drop out of it as tall clips. */
function Clips() {
  return (
    <Stage build={clipping}>
      <div className="absolute overflow-hidden rounded-[1.4cqw] bg-fill-press" style={at(50, 9, 88, 8)}>
        <Still src="/twilight.webp" className="opacity-35" />
      </div>
      {CLIPS.map(({ from, width }, i) => (
        <span key={from} data-part={i} className="absolute rounded-[1cqw] border-[0.6cqw] border-flare bg-flare/25" style={at(from, 9, width, 10)} />
      ))}
      <span data-head className="absolute rounded-full bg-foreground" style={at(50, 9, 0.7, 12)} />
      {CLIPS.map(({ to, cover }, i) => (
        <div key={to} data-clip={i} className="absolute" style={at(to, 39, 21, 37.3)}>
          <Cover name={cover} className="size-full rounded-[1.8cqw]" />
        </div>
      ))}
    </Stage>
  );
}

const SLIDES = ["question", "steps", "before", "words"] as const;
const SLIDE = 33;

const swiping: Build = (tl) => {
  tl.fromTo("[data-slides]", { x: cqw(0) }, { x: cqw(0), duration: 0.01 }, 0);
  SLIDES.forEach((_, i) => {
    if (i) tl.to("[data-slides]", { x: cqw(-SLIDE * i), duration: 0.6, ease: "power3.inOut" }, i * 1.4);
    tl.to("[data-dot]", { opacity: (j: number) => (j === i ? 1 : 0.3), duration: 0.3 }, i * 1.4 + (i ? 0.2 : 0));
  });
  tl.to("[data-slides]", { x: cqw(0), duration: 0.8, ease: "power3.inOut" }, SLIDES.length * 1.4);
};

/** A carousel, swiped through. */
function Carousels() {
  return (
    <Stage build={swiping}>
      <div data-slides className="absolute inset-0">
        {SLIDES.map((name, i) => (
          <div key={name} className="absolute" style={at(33 + i * SLIDE, 28, 31, 38.75)}>
            <Cover name={name} className="size-full rounded-[1.6cqw]" />
          </div>
        ))}
      </div>
      <div className="absolute inset-x-0 top-[53cqw] flex justify-center gap-[1.4cqw]">
        {SLIDES.map((name, i) => (
          <span key={name} data-dot className={cn("size-[1.6cqw] rounded-full bg-foreground", i > 0 && "opacity-30")} />
        ))}
      </div>
    </Stage>
  );
}

/** Three banners of one family, each laid out for its own shape. */
const BANNERS = [
  { y: 11, width: 84, height: 14, type: 5, focus: "100% 70%" },
  { y: 32, width: 60, height: 20, type: 3.8, focus: "80% 60%" },
  { y: 52.5, width: 27, height: 15.2, type: 2.3, focus: "60% 60%" },
];

const unrolling: Build = (tl) => {
  tl.fromTo("[data-banner]", { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "power3.inOut", stagger: 0.35 }, 0.1)
    .fromTo("[data-line]", { x: cqw(-4), opacity: 0 }, { x: cqw(0), opacity: 1, duration: 0.6, ease: "power3.out", stagger: 0.35 }, 0.7)
    .fromTo("[data-face]", { scale: 0 }, { scale: 1, duration: 0.5, ease: "back.out(2)", stagger: 0.35 }, 1)
    .to("[data-banner], [data-face]", { opacity: 0, duration: 0.35 }, 5.4);
};

/** The same line and picture in three sizes, clear of the profile picture. */
function Banners() {
  return (
    <Stage build={unrolling}>
      {BANNERS.map(({ y, width, height, type, focus }, i) => (
        <div key={y} className="absolute" style={at(50, y, width, height)}>
          <div data-banner className="absolute inset-0 overflow-hidden rounded-[1.2cqw] bg-[#26352f]">
            <div className="absolute inset-y-0 right-0 w-2/5 overflow-hidden" style={{ objectPosition: focus }}>
              <Still src="/twilight.webp" />
            </div>
            <p data-line className={cn("absolute top-[14%] font-heading leading-none font-medium tracking-[-0.03em] text-[#dfe9d9]", i < 2 ? "left-[26%]" : "left-[8%]")} style={{ fontSize: cqw(type) }}>
              Light that
              <br />
              follows you.
            </p>
          </div>
          {i < 2 && (
            <span data-face className="absolute bottom-[-2cqw] left-[4%] grid size-[10cqw] place-items-center rounded-full border-[0.7cqw] border-card bg-paper">
              <Cue mood="ready" brackets={false} className="size-[8cqw]" />
            </span>
          )}
        </div>
      ))}
    </Stage>
  );
}

const placing: Build = (tl) => {
  tl.fromTo("[data-photo]", { x: cqw(-44), y: cqw(4), rotation: -8, scale: 0.72 }, { x: cqw(0), y: cqw(0), rotation: 0, scale: 1, duration: 1, ease: "back.inOut(1.3)" }, 0.8)
    .fromTo("[data-words]", { opacity: 0, y: cqw(3) }, { opacity: 1, y: cqw(0), duration: 0.5, ease: "power3.out" }, 1.8)
    .to("[data-photo]", { opacity: 0, duration: 0.3 }, 5.2)
    .to("[data-words]", { opacity: 0, duration: 0.3 }, 5.2)
    .set("[data-photo]", { x: cqw(-44), y: cqw(4), rotation: -8, scale: 0.72 }, 5.6)
    .to("[data-photo]", { opacity: 1, duration: 0.3 }, 5.7);
};

/** A photo is picked from the person's own, and takes its place in a post. */
function YourPhotos() {
  return (
    <Stage build={placing}>
      <div className="absolute grid grid-cols-2 gap-[1.6cqw]" style={at(24, 31.25, 34, 44)}>
        {["10% 70%", "90% 30%", "50% 90%", "70% 60%"].map((focus) => (
          <span key={focus} className="relative overflow-hidden rounded-[1.2cqw] opacity-40" style={{ backgroundImage: "url(/twilight.webp)", backgroundSize: "340%", backgroundPosition: focus }} />
        ))}
      </div>
      <div className="absolute overflow-hidden rounded-[1.6cqw] bg-[#e9e4da]" style={at(72, 31.25, 40, 50)}>
        <p data-words className="absolute bottom-[3.5cqw] left-[3cqw] font-heading text-[5.6cqw] leading-[0.95] font-medium tracking-[-0.03em] text-ink">
          We made this
          <br />
          by hand.
        </p>
      </div>
      <div data-photo className="absolute overflow-hidden rounded-[1.2cqw] bg-[#c9d3dd]" style={at(72, 23.5, 34, 28)}>
        <span className="absolute rounded-full bg-[#3a2220]" style={at(17, 11.5, 9)} />
        <span className="absolute rounded-t-full bg-flare" style={at(17, 26, 21, 17)} />
      </div>
    </Stage>
  );
}

const TEXTS = [
  [22, 17, 20],
  [19, 23, 12],
  [23, 15, 18],
];

const learning: Build = (tl) => {
  tl.fromTo("[data-text]", { x: cqw(-8), opacity: 0 }, { x: cqw(0), opacity: 1, duration: 0.5, ease: "power3.out", stagger: 0.18 }, 0.1)
    .to("[data-text]", { x: cqw(1.5), scale: 0.94, duration: 0.25, stagger: 0.2, repeat: 1, yoyo: true, ease: "power2.inOut" }, 1.1)
    .set("[data-said]", { opacity: 0 }, 0)
    .fromTo("[data-post]", { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.6)" }, 1.6)
    .to("[data-said]", { opacity: 1, duration: 0.05, stagger: 0.14, ease: "none" }, 2.1)
    .to("[data-text], [data-post]", { opacity: 0, duration: 0.35 }, 6);
};

/** Cue listens to what somebody wrote, and the next post sounds like them. */
function YourVoice() {
  return (
    <Stage build={learning}>
      {TEXTS.map((lines, i) => (
        <div key={i} data-text className="absolute grid content-center gap-[1.3cqw] rounded-[1.4cqw] bg-fill-press px-[2.4cqw]" style={at(20, 13 + i * 18.25, 30, 15)}>
          {lines.map((width) => (
            <span key={width} className="h-[1.2cqw] rounded-full bg-foreground/40" style={{ width: cqw(width) }} />
          ))}
        </div>
      ))}
      <div className="absolute" style={at(46, 31.25, 16)}>
        <Cue mood="listening" className="size-full" />
      </div>
      <div data-post className="absolute flex items-center rounded-[1.8cqw] bg-paper px-[3cqw] text-ink" style={at(77, 31.25, 38, 40)}>
        <p className="font-heading text-[5.2cqw] leading-[1.1] font-medium tracking-[-0.02em]">
          {"Plain words. One idea. Then I stop.".split(" ").map((word, i) => (
            <span key={i} data-said>
              {word}{" "}
            </span>
          ))}
        </p>
      </div>
    </Stage>
  );
}

const CHANNELS = [
  { name: "LinkedIn", time: "Tue 09:00" },
  { name: "Instagram", time: "Tue 12:30" },
  { name: "X", time: "Wed 08:15" },
];

const sending: Build = (tl) => {
  tl.fromTo("[data-done]", { scale: 0 }, { scale: 0, duration: 0.01 }, 0)
    .fromTo("[data-row]", { x: cqw(6), opacity: 0 }, { x: cqw(0), opacity: 1, duration: 0.5, ease: "power3.out", stagger: 0.12 }, 0.2)
    .fromTo("[data-yes]", { scale: 1 }, { scale: 0.93, duration: 0.14, repeat: 1, yoyo: true }, 1.8)
    .to("[data-done]", { scale: 1, duration: 0.45, ease: "back.out(2.4)", stagger: 0.35 }, 2.2)
    .to("[data-row]", { opacity: 0, duration: 0.35 }, 5.6);
};

/** A finished post, its channels and times. One yes, and each is scheduled. */
function SchedulePosts() {
  return (
    <Stage build={sending}>
      <div className="absolute" style={at(25, 31.25, 34, 42.5)}>
        <Cover name="room" className="size-full rounded-[1.8cqw]" />
      </div>
      {CHANNELS.map(({ name, time }, i) => (
        <div key={name} data-row className="absolute flex items-center gap-[2cqw] rounded-[1.4cqw] bg-fill-press px-[2.4cqw]" style={at(70, 15 + i * 12, 46, 10)}>
          <FileText className="size-[3.6cqw] text-muted-foreground" />
          <span className="text-[3cqw] font-medium">{name}</span>
          <span className="ml-auto font-mono text-[2.3cqw] text-muted-foreground">{time}</span>
          <span data-done className="grid size-[4.4cqw] place-items-center rounded-full bg-flare text-ink">
            <Check className="size-[3cqw]" strokeWidth={3} />
          </span>
        </div>
      ))}
      <span data-yes className="absolute grid place-items-center rounded-[1.4cqw] bg-paper text-[3cqw] font-medium text-ink" style={at(70, 50, 46, 9)}>
        Yes, schedule these
      </span>
    </Stage>
  );
}

export const posts: Demos = {
  "clips-from-long-videos": Clips,
  carousels: Carousels,
  banners: Banners,
  "your-photos": YourPhotos,
  "your-voice": YourVoice,
  "schedule-posts": SchedulePosts,
};
