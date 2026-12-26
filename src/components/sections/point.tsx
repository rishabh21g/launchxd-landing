"use client";

import { ArrowUp, Undo2 } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Accent, Viewfinder } from "@/components/brand";
import { Cue } from "@/components/cue/cue";
import { Button } from "@/components/ui/button";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type Part = "words" | "ball" | "ground";
type Play = "rise" | "slant" | "shuffle" | "drop" | "pop" | "bump" | "open";
/** `turns` is how often the last word has been moved to the front. */
type Look = { type: "plain" | "italic"; turns: number; ball: "blue" | "flare"; size: "small" | "big"; ground: "paper" | "dusk" | "dark" };
type Change = { say: string; name: string; done: string; look?: (now: Look) => Partial<Look>; play?: Play };
/** `from` is the version a change was made on, so undo knows where to go. */
type Version = { name: string; look: Look; from: number; play?: Play };

const FIRST: Version = { name: "First", look: { type: "plain", turns: 0, ball: "blue", size: "small", ground: "paper" }, from: 0 };
const WORDS = ["too", "many", "tabs"];
const NAMES: Record<Part, string> = { words: "The headline", ball: "The dot", ground: "The background" };
const CHANGES: Record<Part, Change[]> = {
  words: [
    { say: "Bring this in word by word", name: "Word by word", done: "Each word now rises on its own beat.", play: "rise" },
    { say: "Put the last word first", name: "New order", done: "The last word jumps to the front.", look: (now) => ({ turns: (now.turns + 1) % 3 }), play: "shuffle" },
    { say: "Set it in an italic serif", name: "Italic", done: "The headline is in Source Serif, italic.", look: () => ({ type: "italic" }), play: "slant" },
  ],
  ball: [
    { say: "Drop it in like it has weight", name: "Drop", done: "It falls, squashes and settles after two bounces.", play: "drop" },
    { say: "Knock it into the words", name: "Knock", done: "It hits the last word, and the knock runs down the line.", play: "bump" },
    { say: "Make it orange and much bigger", name: "Big orange", done: "Orange, and three times the size.", look: () => ({ ball: "flare", size: "big" }), play: "pop" },
  ],
  ground: [
    { say: "Put it at dusk", name: "Dusk", done: "The scene is at dusk, with white type so it still reads.", look: () => ({ ground: "dusk" }) },
    { say: "Turn the lights off", name: "Lights off", done: "Dark ground, light type.", look: () => ({ ground: "dark" }) },
    { say: "Open the shot from the dot", name: "Open", done: "It starts on the dot, then opens to the whole frame.", play: "open" },
  ],
};

const moves = () => window.matchMedia(MOTION).matches;

/** Performs a change on the film. `was` is where each word stood before it. */
function perform(play: Play, scene: HTMLElement, was: Map<string, number>) {
  const words = gsap.utils.toArray<HTMLElement>(scene.querySelectorAll("[data-word]"));
  const ball = scene.querySelector<HTMLElement>("[data-part=ball]");
  const wide = scene.offsetWidth;
  const tl = gsap.timeline();
  if (!ball) return tl;

  if (play === "rise") tl.fromTo(words, { yPercent: 110, rotation: 8, autoAlpha: 0 }, { yPercent: 0, rotation: 0, autoAlpha: 1, duration: 0.7, stagger: 0.2, ease: "back.out(1.6)" });
  if (play === "slant") tl.fromTo(words, { skewX: 24, yPercent: -12 }, { skewX: 0, yPercent: 0, duration: 0.9, stagger: 0.08, ease: "elastic.out(1, 0.5)" });
  if (play === "pop") tl.fromTo(ball, { scale: 0.5 }, { scale: 1, duration: 1.1, ease: "elastic.out(1, 0.4)" });

  if (play === "shuffle") {
    words.forEach((word, i) => {
      const from = (was.get(word.dataset.word ?? "") ?? word.getBoundingClientRect().left) - word.getBoundingClientRect().left;
      tl.fromTo(word, { x: from }, { x: 0, duration: 0.7, ease: "power3.inOut" }, 0);
      if (i === 0) tl.to(word, { keyframes: { yPercent: [0, -120, 0], rotation: [0, -10, 0] }, duration: 0.7, ease: "sine.inOut" }, 0);
    });
  }

  if (play === "drop") {
    const squash = (much: number) => ({ scaleX: 1 + much, scaleY: 1 - much, duration: 0.08, ease: "power1.out" });
    tl.set(ball, { transformOrigin: "50% 100%" })
      .fromTo(ball, { y: -scene.offsetHeight }, { y: 0, duration: 0.5, ease: "power2.in" })
      .to(ball, squash(0.4))
      .to(ball, { y: -wide * 0.11, scaleX: 1, scaleY: 1, duration: 0.3, ease: "power2.out" })
      .to(ball, { y: 0, duration: 0.3, ease: "power2.in" })
      .to(ball, squash(0.22))
      .to(ball, { y: -wide * 0.03, scaleX: 1, scaleY: 1, duration: 0.17, ease: "power2.out" })
      .to(ball, { y: 0, duration: 0.17, ease: "power2.in" })
      .to(ball, squash(0.1))
      .to(ball, { scaleX: 1, scaleY: 1, duration: 0.3, ease: "back.out(3)" });
  }

  if (play === "bump") {
    tl.set(words, { transformOrigin: "50% 100%" })
      .to(ball, { x: wide * 0.07, duration: 0.4, ease: "power2.out" })
      .to(ball, { x: -wide * 0.02, duration: 0.16, ease: "power3.in" })
      .addLabel("hit")
      .to(ball, { x: 0, duration: 0.9, ease: "elastic.out(1, 0.5)" }, "hit")
      .to([...words].reverse(), { x: -wide * 0.018, rotation: -11, duration: 0.12, stagger: 0.07, ease: "power2.out" }, "hit")
      .to([...words].reverse(), { x: 0, rotation: 0, duration: 0.9, stagger: 0.07, ease: "elastic.out(1, 0.35)" }, "hit+=0.12");
  }

  if (play === "open") {
    const at = `at ${ball.offsetLeft + ball.offsetWidth / 2}px ${ball.offsetTop + ball.offsetHeight / 2}px`;
    tl.fromTo(
      scene,
      { clipPath: `circle(${ball.offsetWidth / 2}px ${at})` },
      { clipPath: `circle(${Math.hypot(wide, scene.offsetHeight)}px ${at})`, duration: 1.3, delay: 0.45, ease: "power3.inOut", clearProps: "clipPath" },
    );
  }
  return tl;
}

/** A small film to try the idea on: pick a part, say a change, and go back to any version. */
export function Point() {
  const root = useRef<HTMLElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const finder = useRef<HTMLSpanElement>(null);
  const cue = useRef<HTMLDivElement>(null);
  const chips = useRef<HTMLOListElement>(null);
  const act = useRef<gsap.core.Timeline | null>(null);
  const next = useRef<{ play?: Play; landed: boolean; was: Map<string, number> } | null>(null);
  const [part, setPart] = useState<Part>("words");
  const [film, setFilm] = useState({ versions: [FIRST], at: 0, note: "Click the headline, the dot or the background." });
  const { look, from } = film.versions[film.at];

  // offsets, not boxes on screen, so a part that is still moving is measured where it will rest
  const place = (duration: number) => {
    const target = scene.current?.querySelector<HTMLElement>("[aria-pressed=true]");
    if (!target) return;
    const pad = target.dataset.part === "ground" ? -14 : 12;
    gsap.to(finder.current, {
      x: target.offsetLeft - pad,
      y: target.offsetTop - pad,
      width: target.offsetWidth + pad * 2,
      height: target.offsetHeight + pad * 2,
      duration: moves() ? duration : 0,
      ease: "power3.out",
      overwrite: true,
    });
  };

  // the section comes out of the dark under a curve, and goes back under another
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        gsap.fromTo("[data-curve=in]", { scaleY: 1 }, { scaleY: 0, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "top 8%", scrub: true } });
        gsap.fromTo("[data-curve=out]", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: root.current, start: "bottom 80%", end: "bottom 15%", scrub: true } });
      });
    },
    { scope: root },
  );

  // the brackets fly to what is picked, then the change is performed
  useGSAP(
    () => {
      place(0.45);
      const now = next.current;
      next.current = null;
      if (!now || !scene.current) return;
      act.current?.kill();
      gsap.set(scene.current, { clearProps: "clipPath" });
      gsap.set(scene.current.querySelectorAll("[data-word], [data-part=ball]"), { clearProps: "transform,opacity,visibility" });
      if (!moves()) return;
      if (now.play) act.current = perform(now.play, scene.current, now.was);
      if (!now.landed) return;
      gsap
        .timeline({ defaults: { overwrite: "auto", transformOrigin: "50% 100%" } })
        .to(cue.current, { scaleX: 1.12, scaleY: 0.82, duration: 0.12 })
        .to(cue.current, { y: -26, scaleX: 0.94, scaleY: 1.08, duration: 0.24, ease: "power2.out" })
        .to(cue.current, { y: 0, duration: 0.2, ease: "power2.in" })
        .to(cue.current, { scaleX: 1.1, scaleY: 0.86, duration: 0.08 })
        .to(cue.current, { scaleX: 1, scaleY: 1, duration: 0.5, ease: "elastic.out(1, 0.45)" });
    },
    { dependencies: [part, film], scope: root },
  );

  // and follow it when it changes size
  useEffect(() => {
    const resize = new ResizeObserver(() => place(0.2));
    scene.current?.querySelectorAll("[data-part]").forEach((el) => resize.observe(el));
    return () => resize.disconnect();
  }, []);

  // the newest version is at the end of the row
  useEffect(() => {
    const row = chips.current;
    if (row) row.scrollTo({ left: row.scrollWidth, behavior: moves() ? "smooth" : "auto" });
  }, [film.versions.length]);

  const cueUp = (play: Play | undefined, landed: boolean) => {
    const words = gsap.utils.toArray<HTMLElement>(scene.current?.querySelectorAll("[data-word]") ?? []);
    next.current = { play, landed, was: new Map(words.map((word) => [word.dataset.word ?? "", word.getBoundingClientRect().left])) };
  };
  const say = (change: Change) => {
    cueUp(change.play, true);
    const unseen = !moves() && change.play && !change.look;
    setFilm({
      versions: [...film.versions, { name: change.name, look: { ...look, ...change.look?.(look) }, from: film.at, play: change.play }],
      at: film.versions.length,
      note: unseen ? "Added. Your device has motion turned off, so it is not played here." : change.done,
    });
  };
  const goTo = (at: number, play?: Play) => {
    cueUp(play, false);
    setFilm({ ...film, at, note: at ? `Back to version ${at + 1}. The others are kept.` : "Back to the first version. The others are kept." });
  };

  const light = look.ground === "paper";
  const words = WORDS.map((_, i) => WORDS[(i - look.turns + WORDS.length) % WORDS.length]);
  const pick = (p: Part) => ({
    "data-part": p,
    "aria-pressed": part === p,
    "aria-label": `Pick ${NAMES[p].toLowerCase()}`,
    onClick: () => setPart(p),
  });
  const focus = cn("outline-none focus-visible:outline-2 focus-visible:outline-dashed", light ? "focus-visible:outline-ink" : "focus-visible:outline-paper");

  return (
    <section id="point" ref={root} className="ground-flare gutter relative flex min-h-svh flex-col justify-center overflow-clip py-24 lg:pt-20">
      <div className="mx-auto w-full max-w-3xl lg:max-w-[clamp(56rem,calc((100svh-21rem)*16/9+24rem),88rem)]">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-4">
          <h2 className="text-title font-medium sm:whitespace-nowrap">
            Point at it. <br className="sm:hidden" />
            <Accent>Say</Accent> it.
          </h2>
          <p className="max-w-[42ch] text-lede text-muted-foreground">Every part of a film can be clicked and changed in plain words. Try it on this one.</p>
        </div>

        <div className="mt-7 grid gap-x-8 gap-y-6 lg:grid-cols-[minmax(0,1fr)_22rem]">
          <div className="min-w-0">
            <div className="@container relative aspect-video overflow-hidden rounded-lg bg-ink">
              <div ref={scene} className="absolute inset-0">
                <button {...pick("ground")} className={cn("absolute inset-0 cursor-pointer transition-colors duration-500 focus-visible:-outline-offset-8", focus, light ? "bg-paper" : "bg-black")}>
                  <Image
                    src="/twilight.webp"
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 65vw, 100vw"
                    className={cn("object-cover transition-opacity duration-700", look.ground === "dusk" ? "opacity-100" : "opacity-0")}
                  />
                </button>
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center gap-[2cqw]">
                  <button
                    {...pick("words")}
                    className={cn(
                      "pointer-events-auto flex cursor-pointer gap-[0.22em] text-[11cqw] leading-none font-medium tracking-[-0.045em] whitespace-nowrap transition-colors duration-500 focus-visible:outline-offset-4",
                      focus,
                      light ? "text-ink" : "text-paper",
                      look.type === "italic" && "font-serif font-normal italic",
                    )}
                  >
                    {words.map((word, i) => (
                      <span key={word} data-word={word} className="inline-block">
                        {i ? word : word[0].toUpperCase() + word.slice(1)}
                      </span>
                    ))}
                  </button>
                  <button
                    {...pick("ball")}
                    className={cn(
                      "pointer-events-auto relative shrink-0 cursor-pointer rounded-full transition-[width,height,margin,background-color] duration-500 after:absolute after:-inset-3 after:rounded-full focus-visible:outline-offset-4",
                      focus,
                      look.size === "big" ? "size-[15cqw]" : "mt-[5cqw] size-[5cqw]",
                      look.ball === "flare" ? "bg-flare" : "bg-[#9cc7ff]",
                    )}
                  />
                </div>
              </div>
              <span ref={finder} aria-hidden className="pointer-events-none absolute top-0 left-0 max-sm:[--corner:1rem]">
                <Viewfinder className={cn(look.ground === "dusk" && "text-paper")} />
              </span>
            </div>

            <ol ref={chips} aria-label="Versions" className="-mx-1 mt-2 flex gap-2 overflow-x-auto p-1 [scrollbar-width:none]">
              {film.versions.map((version, i) => (
                <li key={i} className="shrink-0">
                  <Button
                    size="lg"
                    variant={i === film.at ? "default" : "secondary"}
                    aria-current={i === film.at ? "true" : undefined}
                    onClick={() => goTo(i, version.play)}
                  >
                    <span className="font-mono text-xs">v{i + 1}</span> {version.name}
                  </Button>
                </li>
              ))}
            </ol>
          </div>

          <div className="flex flex-col justify-between gap-6 lg:pb-13">
            <div className="flex items-center gap-4 lg:gap-5">
              <div ref={cue} className="shrink-0">
                <Cue mood="fixing" body="ink" className="size-24 lg:size-36" />
              </div>
              <p role="status" className="min-h-18 content-center text-base font-medium">
                {film.note}
              </p>
            </div>
            <div>
              <p className="flex items-center justify-between text-lg font-medium">
                {NAMES[part]}
                <Button variant="ghost" size="lg" disabled={!film.at} onClick={() => goTo(from)}>
                  <Undo2 /> Undo
                </Button>
              </p>
              <ul className="mt-2 grid gap-2">
                {CHANGES[part].map((change) => (
                  <li key={change.say} className="grid lg:min-h-15">
                    <Button size="say" onClick={() => say(change)}>
                      {change.say}
                      <ArrowUp className="text-flare" />
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      <span
        data-curve="in"
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[30svh] origin-top [transform:scaleY(0)] rounded-[0_0_50%_50%/0_0_100%_100%] bg-ink motion-reduce:hidden lg:h-[45svh]"
      />
      <span
        data-curve="out"
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[30svh] origin-bottom [transform:scaleY(0)] rounded-[50%_50%_0_0/100%_100%_0_0] bg-ink motion-reduce:hidden lg:h-[45svh]"
      />
    </section>
  );
}
