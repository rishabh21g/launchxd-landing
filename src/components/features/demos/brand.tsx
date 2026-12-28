"use client";

import { Heart, Star } from "lucide-react";
import type { ReactNode } from "react";
import { Viewfinder } from "@/components/brand";
import { Cue } from "@/components/cue/cue";
import { cn } from "@/lib/utils";
import { at, type Build, cqw, Stage, Still } from "./finish-parts";
import type { Demos } from "./types";

/** What is found on the page: where it was, where it goes, and at which height the brackets pass it. */
const FOUND: { from: [number, number]; to: [number, number]; look: ReactNode }[] = [
  { from: [14, 13], to: [69, 15], look: <Star className="size-[7cqw] fill-flare text-flare" /> },
  { from: [24, 24], to: [86, 15], look: <span className="font-heading font-medium text-[8cqw] leading-none">Aa</span> },
  {
    from: [18, 38],
    to: [69, 31.25],
    look: (
      <span className="flex -space-x-[1.6cqw] *:size-[5cqw] *:rounded-full *:border *:border-foreground/40">
        <i className="bg-flare" />
        <i className="bg-paper" />
        <i className="bg-ink" />
      </span>
    ),
  },
  { from: [40, 38], to: [86, 31.25], look: <span className="h-[5cqw] w-[10cqw] rounded-full border-[0.5cqw] border-foreground" /> },
  {
    from: [16, 50],
    to: [69, 47.5],
    look: (
      <span className="grid justify-items-center gap-[0.6cqw]">
        <i className="size-[3.6cqw] rounded-full bg-foreground" />
        <i className="h-[3cqw] w-[7cqw] rounded-t-full bg-foreground" />
      </span>
    ),
  },
  { from: [40, 50], to: [86, 47.5], look: <span className="relative size-full"><Still src="/twilight.webp" /></span> },
];

const finding: Build = (tl) => {
  tl.set("[data-found]", { opacity: 0 }, 0).set("[data-reader]", { y: cqw(-20) }, 0).to("[data-reader]", { y: cqw(20), duration: 3.4, ease: "none" }, 0.2);
  FOUND.forEach(({ from, to }, i) => {
    const t = 0.2 + ((from[1] - 11) / 40) * 3.4 + (i % 2) * 0.18;
    tl.fromTo(
      `[data-found="${i}"]`,
      { x: cqw(from[0] - to[0]), y: cqw(from[1] - to[1]), scale: 0.5, opacity: 0 },
      { x: cqw(0), y: cqw(0), scale: 1, opacity: 1, duration: 0.7, ease: "back.out(1.3)" },
      t,
    );
  });
  tl.to("[data-reader]", { y: cqw(0), duration: 0.6, ease: "power3.inOut" }, 4).to("[data-found]", { opacity: 0, scale: 0.6, duration: 0.35, stagger: 0.04 }, 6.4).to("[data-reader]", { y: cqw(-20), duration: 0.5, ease: "power3.inOut" }, 6.4);
};

/** Brackets read down a page, and what it is made of comes out: mark, letters, colours, shapes, people and pictures. */
function BrandResearch() {
  return (
    <Stage build={finding}>
      <div className="absolute overflow-hidden rounded-[2cqw] border bg-background" style={at(28, 31.25, 46, 54)}>
        <div className="absolute inset-x-[5cqw] top-[7cqw] flex items-center gap-[2cqw]">
          <Star className="size-[4cqw] fill-current" />
          <span className="ml-auto h-[1.2cqw] w-[6cqw] rounded-full bg-muted-foreground/50" />
          <span className="h-[1.2cqw] w-[6cqw] rounded-full bg-muted-foreground/50" />
        </div>
        <div className="absolute inset-x-[5cqw] top-[17cqw] grid gap-[1.6cqw]">
          <span className="h-[3cqw] w-4/5 rounded-full bg-foreground" />
          <span className="h-[3cqw] w-3/5 rounded-full bg-foreground" />
        </div>
        <span className="absolute top-[31cqw] left-[5cqw] h-[5cqw] w-[13cqw] rounded-full bg-flare" />
        <span className="absolute top-[31cqw] left-[21cqw] h-[5cqw] w-[13cqw] rounded-full border-[0.4cqw] border-foreground" />
        <div className="absolute inset-x-[5cqw] top-[40cqw] h-[20cqw] overflow-hidden rounded-t-[1.5cqw]">
          <Still src="/twilight.webp" />
        </div>
      </div>
      <div data-reader className="absolute [--corner:3cqw]" style={at(28, 31.25, 51, 11)}>
        <Viewfinder />
      </div>
      {FOUND.map(({ to, look }, i) => (
        <div key={i} data-found={i} className="absolute flex items-center justify-center overflow-hidden rounded-[2cqw] border bg-secondary text-secondary-foreground" style={at(to[0], to[1], 15, 14)}>
          {look}
        </div>
      ))}
    </Stage>
  );
}

/** What three others posted. The ones people liked stand taller. */
const POSTS = [
  { x: 10, tall: 12 },
  { x: 22, tall: 26, liked: true },
  { x: 34, tall: 9 },
  { x: 46, tall: 15 },
  { x: 58, tall: 32, liked: true },
  { x: 70, tall: 11 },
  { x: 82, tall: 22, liked: true },
];
const FLOOR = 50;

const noticing: Build = (tl) => {
  const liked = POSTS.flatMap((p, i) => (p.liked ? [i] : []));
  tl.set("[data-idea]", { scale: 0, rotation: -14 }, 0)
    .set("[data-heart]", { scale: 0 }, 0)
    .fromTo("[data-post]", { scaleY: 0 }, { scaleY: 1, duration: 0.5, ease: "back.out(1.6)", stagger: 0.09 }, 0.2);
  liked.forEach((i, turn) => tl.to(`[data-heart="${i}"]`, { scale: 1, duration: 0.35, ease: "back.out(3)" }, 1.3 + turn * 0.25));
  liked.forEach((i, turn) => tl.to(`[data-heart="${i}"]`, { x: cqw(50 - POSTS[i].x), y: cqw(FLOOR - 21 - (FLOOR - POSTS[i].tall - 5)), scale: 0.4, duration: 0.5, ease: "power3.in" }, 2.6 + turn * 0.1));
  tl.to("[data-post]", { opacity: 0.25, duration: 0.4 }, 2.8)
    .set("[data-heart]", { scale: 0 }, 3.32)
    .to("[data-idea]", { scale: 1, rotation: 0, duration: 0.7, ease: "back.out(1.8)" }, 3.25)
    .to("[data-idea]", { scale: 0, rotation: 8, duration: 0.35, ease: "power3.in" }, 6.4)
    .to("[data-post]", { scaleY: 0, duration: 0.35, ease: "power3.in", stagger: 0.03 }, 6.5)
    .to({}, { duration: 0.1 });
};

/** Among everybody's posts a few are liked. What they share becomes an idea of your own. */
function WhatToPost() {
  return (
    <Stage build={noticing}>
      {POSTS.map(({ x, tall, liked }, i) => (
        <div key={x}>
          <div data-post className={cn("absolute origin-bottom rounded-[1.2cqw] opacity-25", liked ? "bg-foreground" : "bg-muted-foreground")} style={at(x + 4, FLOOR - tall / 2, 9, tall)} />
          {liked && (
            <div data-heart={i} className="absolute flex items-center justify-center" style={{ ...at(x + 4, FLOOR - tall - 5, 7), transform: "scale(0)" }}>
              <Heart className="size-full fill-flare text-flare" />
            </div>
          )}
        </div>
      ))}
      <div className="absolute h-[0.4cqw] rounded-full bg-muted-foreground/50" style={at(50, FLOOR + 1.5, 90, 0.5)} />
      <div data-idea className="ground-ink absolute overflow-hidden rounded-[2.4cqw] border-[0.4cqw] border-flare" style={at(50, 29, 44, 36)}>
        <div className="absolute inset-x-0 top-0 flex h-[21cqw] items-center justify-center">
          <Cue mood="showing" className="size-[17cqw]" />
        </div>
        <div className="absolute inset-x-[4cqw] bottom-[4cqw] grid gap-[1.8cqw]">
          <span className="h-[2.4cqw] w-4/5 rounded-full bg-foreground" />
          <span className="h-[1.3cqw] rounded-full bg-muted-foreground" />
          <span className="h-[1.3cqw] w-3/5 rounded-full bg-muted-foreground" />
        </div>
      </div>
    </Stage>
  );
}

/** The four looks a brand gets, each with its words and its light on the picture. */
const THEMES = [
  { name: "Brand", grade: "", title: "text-paper font-medium", word: "text-flare" },
  { name: "Dark", grade: "brightness(0.82) contrast(1.08)", title: "text-paper font-normal", word: "text-flare" },
  { name: "Light", grade: "brightness(1.12) saturate(0.92)", title: "text-paper font-normal", word: "text-flare" },
  { name: "Bold", grade: "contrast(1.1) saturate(1.15)", title: "text-flare font-bold", word: "text-paper" },
];
const chip = (i: number) => 17 + i * 22;

const dressing: Build = (tl) => {
  tl.set("[data-theme]", { opacity: 0 }, 0).set('[data-theme="0"]', { opacity: 1 }, 0).set("[data-pick]", { x: cqw(0) }, 0);
  [1, 2, 3, 0].forEach((i, turn) => {
    const t = 1.2 + turn * 1.6;
    tl.to("[data-pick]", { x: cqw(chip(i) - chip(0)), duration: 0.4, ease: "back.out(1.5)" }, t)
      .set("[data-theme]", { opacity: 0 }, t + 0.25)
      .set(`[data-theme="${i}"]`, { opacity: 1 }, t + 0.25)
      .fromTo(`[data-theme="${i}"] [data-words]`, { scale: 0.9 }, { scale: 1, duration: 0.45, ease: "back.out(2.4)" }, t + 0.25);
  });
  tl.to({}, { duration: 0.6 });
};

/** One video, dressed in each of a brand's looks in turn. */
function BrandThemes() {
  return (
    <Stage build={dressing}>
      <div className="absolute overflow-hidden rounded-[2cqw] bg-ink" style={at(50, 24, 74, 41.6)}>
        {THEMES.map(({ name, grade, title, word }, i) => (
          <div key={name} data-theme={i} className={cn("absolute inset-0", i > 0 && "opacity-0")}>
            <div className="absolute inset-0" style={{ filter: grade || undefined }}>
              <Still src="/twilight.webp" />
            </div>
            <div className="absolute inset-0 bg-ink/35" />
            <p data-words className={cn("absolute inset-0 flex items-center justify-center gap-[2cqw] text-[9cqw] leading-none tracking-[-0.04em]", title)}>
              Your <span className={word}>look</span>
            </p>
          </div>
        ))}
      </div>
      {THEMES.map(({ name, title }, i) => (
        <div key={name} className={cn("absolute flex items-center justify-center rounded-[1.4cqw] bg-ink text-[3.6cqw] leading-none", title)} style={at(chip(i), 54.5, 18, 9)}>
          {name}
        </div>
      ))}
      <div data-pick className="absolute rounded-[2cqw] border-[0.6cqw] border-flare" style={at(chip(0), 54.5, 20.4, 11.4)} />
    </Stage>
  );
}

export const brand: Demos = {
  "brand-research": BrandResearch,
  "what-to-post": WhatToPost,
  "brand-themes": BrandThemes,
};
