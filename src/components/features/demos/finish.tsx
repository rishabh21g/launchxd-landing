"use client";

import { AudioLines, Check, Minus, Music, Star } from "lucide-react";
import type { ReactNode } from "react";
import { Viewfinder } from "@/components/brand";
import { Cue } from "@/components/cue/cue";
import { still } from "@/lib/films";
import { cn } from "@/lib/utils";
import { at, Bars, type Build, cqw, Stage, Still } from "./finish-parts";
import type { Demos } from "./types";

const COUNT = 52;
const COLUMNS = Array.from({ length: COUNT }, (_, i) => i);
const TALL = 74;

/** Heights of one column at a moment of the loop, 0 to 1. The music makes room where the voice is. */
function mix(i: number, now: number) {
  const from = i - (-16 + now * (COUNT + 32));
  const near = Math.min(1, Math.max(0, (15 - Math.abs(from)) / 6));
  const voice = near * near * (3 - 2 * near);
  const beat = Math.sin(i * 0.9 + now * Math.PI * 12) * Math.sin(i * 0.31 - now * Math.PI * 4);
  return {
    music: (0.52 + 0.4 * beat) * (1 - 0.82 * voice),
    voice: voice * (0.28 + 0.72 * Math.abs(Math.sin(from * 0.52) * Math.cos(from * 0.17))),
  };
}
const bar = (level: number) => {
  const height = Math.max(0.01, level * TALL);
  return { y: (50 - height / 2).toFixed(2), height: height.toFixed(2) };
};

const mixing: Build = (tl, root) => {
  const music = root.querySelectorAll("[data-music]");
  const voice = root.querySelectorAll("[data-voice]");
  const set = (el: Element, level: number) => {
    const { y, height } = bar(level);
    el.setAttribute("y", y);
    el.setAttribute("height", height);
  };
  const time = { now: 0 };
  tl.to(time, {
    now: 1,
    duration: 7,
    ease: "none",
    onUpdate: () =>
      COLUMNS.forEach((i) => {
        const level = mix(i, time.now);
        set(music[i], level.music);
        set(voice[i], level.voice);
      }),
  });
};

/** A voice passes through the music, which ducks under it and comes back. */
function Sound() {
  return (
    <Stage build={mixing}>
      <svg viewBox="0 0 160 100" className="absolute inset-0 size-full">
        {COLUMNS.map((i) => (
          <rect key={i} data-music x={3 + i * 3} width="1.6" rx="0.8" {...bar(mix(i, 0.5).music)} className="fill-muted-foreground/60" />
        ))}
        {COLUMNS.map((i) => (
          <rect key={i} data-voice x={2.8 + i * 3} width="2" rx="1" {...bar(mix(i, 0.5).voice)} className="fill-primary" />
        ))}
      </svg>
    </Stage>
  );
}

const FINDS: { x: number; y: number; tag: string; look: ReactNode }[] = [
  { x: 14, y: 43, tag: "OFL", look: <span className="font-heading font-medium text-[7cqw] leading-none">Aa</span> },
  { x: 25, y: 18, tag: "CC0", look: <Music className="size-[6cqw]" /> },
  { x: 50, y: 10, tag: "CC0", look: <Still src="/twilight.webp" /> },
  { x: 75, y: 18, tag: "MIT", look: <Star className="size-[6cqw]" /> },
  { x: 86, y: 43, tag: "CC0", look: <AudioLines className="size-[6cqw]" /> },
];

const catching: Build = (tl, root) => {
  const finds = root.querySelectorAll("[data-find]");
  const tags = root.querySelectorAll("[data-tag]");
  FINDS.forEach(({ x, y }, i) => {
    const t = 0.2 + i * 0.55;
    const side = Math.sign(x - 50);
    tl.fromTo(
      finds[i],
      { x: cqw((x - 50) * 0.9), y: cqw((y - 46) * 0.9), rotation: 70 * (side || 1), scale: 1, opacity: 0 },
      { x: cqw(0), y: cqw(0), rotation: 0, opacity: 1, duration: 0.6, ease: "back.out(1.3)" },
      t,
    )
      .fromTo(tags[i], { scale: 0, rotation: -25 }, { scale: 1, rotation: 0, duration: 0.35, ease: "back.out(3)" }, t + 0.5)
      .to("[data-catcher]", { x: cqw(side * 3), y: cqw(-1.5), rotation: side * 8, duration: 0.18, ease: "power2.out" }, t + 0.05)
      .to("[data-catcher]", { x: cqw(0), y: cqw(0), rotation: 0, duration: 0.3, ease: "back.out(2)" }, t + 0.23)
      .to(finds[i], { x: cqw(50 - x), y: cqw(46 - y), scale: 0.1, opacity: 0, duration: 0.45, ease: "power3.in" }, 5 + i * 0.08);
  });
  tl.to("[data-catcher]", { scale: 1.14, duration: 0.18, ease: "power2.out" }, 5.65)
    .to("[data-catcher]", { scale: 1, duration: 0.4, ease: "back.out(3)" }, 5.83)
    .to({}, { duration: 0.3 });
};

/** Cue catches letters, music, icons and a picture, and each gets its licence tag. */
function Assets() {
  return (
    <Stage build={catching}>
      {FINDS.map(({ x, y, tag, look }) => (
        <div key={x} data-find className="absolute" style={at(x, y, 14)}>
          <div className="relative flex size-full items-center justify-center overflow-hidden rounded-[2cqw] border bg-secondary text-secondary-foreground">{look}</div>
          <div className="absolute inset-x-0 -bottom-[2.4cqw] flex justify-center">
            <span data-tag className="rounded-full bg-foreground px-[1.6cqw] py-[0.8cqw] font-mono text-[3.2cqw] leading-none font-medium text-background">
              {tag}
            </span>
          </div>
        </div>
      ))}
      <div data-catcher className="ground-ink absolute flex items-center justify-center rounded-[4cqw] border" style={at(50, 45, 25)}>
        <Cue mood="showing" className="size-[19cqw]" />
      </div>
    </Stage>
  );
}

const ROWS = [
  { kind: "pace", y: 12.5, match: true },
  { kind: "colour", y: 25, match: true },
  { kind: "layout", y: 37.5, match: false },
  { kind: "sound", y: 50, match: true },
] as const;

const checking: Build = (tl) => {
  tl.set("[data-row]", { opacity: 0.3 }, 0).set("[data-link]", { scaleX: 0 }, 0).set("[data-mark]", { scale: 0 }, 0).set("[data-gauge]", { y: cqw(0) }, 0);
  ROWS.forEach(({ y }, i) => {
    const t = 0.3 + i * 1.1;
    if (i) tl.to("[data-gauge]", { y: cqw(y - ROWS[0].y), duration: 0.4, ease: "power3.inOut" }, t - 0.3);
    tl.to(`[data-row="${i}"]`, { opacity: 1, duration: 0.25 }, t)
      .to(`[data-link="${i}"]`, { scaleX: 1, duration: 0.3, ease: "power2.inOut" }, t + 0.2)
      .to(`[data-mark="${i}"]`, { scale: 1, duration: 0.4, ease: "back.out(2.5)" }, t + 0.42);
  });
  tl.to("[data-row]", { opacity: 0.3, duration: 0.4 }, 6.2)
    .to("[data-link]", { scaleX: 0, duration: 0.3 }, 6.2)
    .to("[data-mark]", { scale: 0, duration: 0.3 }, 6.2)
    .to("[data-gauge]", { y: cqw(0), duration: 0.5, ease: "power3.inOut" }, 6.2);
};

/** One measured thing about a film, drawn: its cuts, its colours, its layout or its sound. */
function Trait({ kind, ours }: { kind: (typeof ROWS)[number]["kind"]; ours: boolean }) {
  if (kind === "pace")
    return (
      <span className="flex h-full gap-[0.8cqw]">
        {[3, 1, 1, 4, 2].map((length, i) => (
          <span key={i} className="rounded-[0.6cqw] bg-foreground" style={{ flexGrow: length }} />
        ))}
      </span>
    );
  if (kind === "colour")
    return (
      <span className="flex h-full overflow-hidden rounded-[0.8cqw] border">
        <span className="flex-[2] bg-ink" />
        <span className="flex-1 bg-flare" />
        <span className="flex-1 bg-paper" />
        <span className="relative flex-1">
          <Still src="/twilight.webp" />
        </span>
      </span>
    );
  if (kind === "layout")
    return (
      <span className={cn("flex h-full gap-[1.5cqw]", ours && "flex-row-reverse")}>
        <span className="w-[12cqw] rounded-[0.8cqw] bg-foreground" />
        <span className="flex flex-1 flex-col justify-center gap-[1.2cqw]">
          <span className="h-[1.2cqw] rounded-full bg-foreground" />
          <span className={cn("h-[1.2cqw] w-3/5 rounded-full bg-foreground", ours && "self-end")} />
        </span>
      </span>
    );
  return <Bars levels={[20, 45, 80, 55, 30, 70, 100, 60, 35, 20, 50, 85, 40, 25]} />;
}

/** Two films side by side. Each row is measured: three meet, one does not. */
function Checks() {
  return (
    <Stage build={checking}>
      {[24, 76].map((x) => (
        <div key={x} className="absolute rounded-[2cqw] border bg-background" style={at(x, 31.25, 38, 52)} />
      ))}
      {ROWS.map(({ kind, y, match }, i) => (
        <div key={kind}>
          {[24, 76].map((x) => (
            <div key={x} data-row={i} className="absolute" style={at(x, y, 31, 7)}>
              <Trait kind={kind} ours={x > 50} />
            </div>
          ))}
          {match && <div data-link={i} className="absolute bg-foreground" style={at(50, y, 14, 0.7)} />}
          <div
            data-mark={i}
            className={cn("absolute flex items-center justify-center rounded-full border-2", match ? "border-primary bg-primary text-primary-foreground" : "border-muted-foreground bg-background text-muted-foreground")}
            style={at(50, y, 7)}
          >
            {match ? <Check className="size-[4.4cqw]" strokeWidth={3} /> : <Minus className="size-[4.4cqw]" strokeWidth={3} />}
          </div>
        </div>
      ))}
      <div data-gauge className="absolute [--corner:3cqw]" style={{ ...at(50, 12.5, 96, 11.5), transform: "translateY(37.5cqw)" }}>
        <Viewfinder className="text-foreground" />
      </div>
    </Stage>
  );
}

/** Video sizes to scale: each is a share of the 4K width. */
const SIZES = [
  { name: "720p", share: 1 / 3 },
  { name: "1080p", share: 1 / 2 },
  { name: "4K", share: 1 },
];

const sharpening: Build = (tl, root) => {
  const canvas = root.querySelector("canvas");
  const picture = root.querySelector("img");
  // redraws the still with this many dots across; 0 shows the still itself
  const draw = (dots: number) => {
    const pen = canvas?.getContext("2d");
    if (!canvas || !pen) return;
    const ready = dots > 0 && picture?.complete && picture.naturalWidth > 0;
    canvas.style.opacity = ready ? "1" : "0";
    if (!ready) return;
    canvas.width = dots;
    canvas.height = Math.round((dots * 9) / 16);
    pen.drawImage(picture, 0, 0, canvas.width, canvas.height);
  };
  tl.set("[data-frame]", { scale: 1 / 3 }, 0)
    .call(draw, [16], 0.01)
    .to("[data-frame]", { scale: 1 / 2, duration: 0.5, ease: "back.out(1.8)" }, 1)
    .call(draw, [36], 1.1)
    .to("[data-frame]", { scale: 1, duration: 0.8, ease: "expo.inOut" }, 2.1)
    .call(draw, [72], 2.5)
    .call(draw, [150], 2.9)
    .call(draw, [0], 3.2)
    .call(draw, [36], 5.8)
    .to("[data-frame]", { scale: 1 / 3, duration: 0.6, ease: "expo.inOut" }, 5.7)
    .call(draw, [16], 6.1)
    .to({}, { duration: 0.1 });
};

/** A frame grows from small and blocky to 4K and sharp. */
function Export() {
  const [width, height] = [88, 49.5];
  return (
    <Stage build={sharpening}>
      <div className="absolute" style={at(50, 31.25, width, height)}>
        <div className="absolute inset-0 rounded-[0.8cqw] border-2 border-dashed border-muted-foreground" />
        <div data-frame className="absolute inset-0 origin-bottom-left overflow-hidden rounded-[0.8cqw] bg-ink">
          <Still src={still("homy")} />
          <canvas className="absolute inset-0 size-full opacity-0 [image-rendering:pixelated]" />
        </div>
        {SIZES.map(({ name, share }) => (
          <div key={name} className="absolute bottom-0 left-0" style={{ width: cqw(width * share), height: cqw(height * share) }}>
            <span className="absolute top-[1cqw] right-[1cqw] rounded-[0.6cqw] bg-ink px-[1.2cqw] py-[0.8cqw] font-mono text-[3.2cqw] leading-none text-paper">{name}</span>
            {share < 1 && <span className="absolute inset-0 rounded-tr-[0.8cqw] border-t-2 border-r-2 border-dashed border-muted-foreground" />}
          </div>
        ))}
      </div>
    </Stage>
  );
}

export const finish: Demos = {
  sound: Sound,
  assets: Assets,
  checks: Checks,
  export: Export,
};
