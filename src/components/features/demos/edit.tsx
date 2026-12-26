"use client";

import { Toggle } from "@base-ui/react/toggle";
import { Draggable } from "gsap/Draggable";
import { MousePointer2, Undo2 } from "lucide-react";
import Image from "next/image";
import { type KeyboardEvent, useRef, useState } from "react";
import { Viewfinder } from "@/components/brand";
import { Cue } from "@/components/cue/cue";
import { gsap, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { box, cqw, onAnyGround, Stage, Still, useLoop, Wave } from "./make-parts";
import type { Demos } from "./types";

gsap.registerPlugin(Draggable);

/** Where each clip ends up, and how far from there it starts. */
const TAKES = [
  { film: "skydive", x: 6, w: 20, dx: 30, dy: 9, turn: 17, size: 1.15 },
  { film: "onehand", x: 27, w: 14, dx: -20, dy: -9, turn: -13, size: 1.3 },
  { film: "homy", x: 42, w: 22, dx: 26, dy: -10, turn: 8, size: 0.9 },
  { film: "traxy", x: 65, w: 12, dx: -29, dy: -11, turn: -22, size: 1.2 },
  { film: "deepline", x: 78, w: 16, dx: -57, dy: 12, turn: -7, size: 1.1 },
];
const SCRAPS = [
  { x: 49, y: 17, w: 9, turn: 28 },
  { x: 88, y: 22, w: 7, turn: -34 },
  { x: 4, y: 20, w: 8, turn: 12 },
  { x: 64, y: 33, w: 10, turn: -9 },
];

/** Cue lands on the button once and the mess becomes a film. One undo, and it is a mess again. */
function EditItForMe() {
  const { root } = useLoop((tl) => {
    const messy = { x: (i: number) => cqw(TAKES[i].dx), y: (i: number) => cqw(TAKES[i].dy), rotation: (i: number) => TAKES[i].turn, scale: (i: number) => TAKES[i].size };
    const neat = { x: "0cqw", y: "0cqw", rotation: 0, scale: 1 };

    tl.to("[data-cue]", { scaleY: 0.86, scaleX: 1.08, duration: 0.18 }, 0.7)
      .to("[data-cue]", { y: "-8cqw", scaleY: 1.06, scaleX: 0.96, duration: 0.28, ease: "power2.out" }, 0.88)
      .to("[data-cue]", { y: "1.6cqw", scaleY: 0.82, scaleX: 1.12, duration: 0.2, ease: "power2.in" }, 1.16)
      .to("[data-button]", { y: "1.6cqw", duration: 0.05 }, 1.33)
      .to("[data-button]", { y: "0cqw", duration: 0.5, ease: "back.out(3)" }, 1.42)
      .to("[data-cue]", { y: "0cqw", scaleY: 1, scaleX: 1, duration: 0.5, ease: "back.out(3)" }, 1.42)
      .fromTo("[data-ring]", { scale: 0.1, opacity: 1 }, { scale: 1, opacity: 0, duration: 0.9, ease: "power2.out", immediateRender: false }, 1.36)
      .fromTo("[data-take]", messy, { ...neat, duration: 0.8, ease: "back.out(1.3)", stagger: { each: 0.07, from: "center" } }, 1.45)
      .fromTo("[data-scrap]", { y: "0cqw", rotation: (i) => SCRAPS[i].turn, opacity: 1 }, { y: "45cqw", rotation: "+=120", opacity: 0, duration: 0.7, ease: "power2.in", stagger: 0.05 }, 1.4)
      .fromTo("[data-bar]", { scaleY: 0 }, { scaleY: 1, duration: 0.5, ease: "back.out(2)", stagger: 0.012 }, 2)
      .fromTo("[data-extra]", { scaleX: 0 }, { scaleX: 1, duration: 0.4, stagger: 0.09 }, 2.2)
      .fromTo("[data-head]", { opacity: 0 }, { opacity: 1, duration: 0.15 }, 2.9)
      .fromTo("[data-head]", { x: "0cqw" }, { x: "88cqw", duration: 2, ease: "none" }, 2.9)
      .to("[data-head]", { opacity: 0, duration: 0.15 }, 4.9)
      .to("[data-undo]", { rotation: -360, duration: 0.7, ease: "back.inOut(1.4)" }, 5.2)
      .to("[data-extra]", { scaleX: 0, duration: 0.3, stagger: 0.03 }, 5.5)
      .to("[data-bar]", { scaleY: 0, duration: 0.3 }, 5.5)
      .to("[data-take]", { ...messy, duration: 0.7, ease: "power3.inOut", stagger: 0.03 }, 5.6)
      .to("[data-scrap]", { y: "0cqw", rotation: (i) => SCRAPS[i].turn, opacity: 1, duration: 0.6 }, 5.7);
  });

  return (
    <Stage ref={root}>
      {SCRAPS.map(({ x, y, w }) => (
        <span key={x} data-scrap style={box(x, y, w, 4.5)} className="rounded-[0.8cqw] bg-muted-foreground opacity-0" />
      ))}
      <span data-extra style={box(27, 7, 24, 3.4)} className="origin-left rounded-[0.8cqw] bg-primary" />
      <span data-extra style={box(65, 7, 15, 3.4)} className="origin-left rounded-[0.8cqw] bg-primary" />
      {TAKES.map(({ film, x, w }) => (
        <div key={film} data-take style={box(x, 12, w, 13)} className="overflow-hidden rounded-[1.2cqw] ring-1 ring-foreground/20">
          <Still slug={film} />
        </div>
      ))}
      {[8, 13, 6, 17, 10, 15, 13].map((w, i, all) => (
        <span key={i} data-extra style={box(6 + all.slice(0, i).reduce((a, b) => a + b + 1, 0), 26.8, w, 2)} className="origin-left rounded-full bg-foreground/35" />
      ))}
      <Wave n={56} seed={4} style={box(6, 30.5, 88, 6.5)} />
      <div data-head style={box(6, 5.5, 0.6, 33)} className="rounded-full bg-foreground opacity-0" />

      <span data-ring style={{ ...box(-10, -5, 120, 120), borderWidth: cqw(1.6) }} className="rounded-full border-primary opacity-0" />
      <span data-button style={box(36, 54, 28, 4.6)} className="rounded-full bg-foreground" />
      <div data-cue style={{ ...box(41.6, 41, 16, 16), ...onAnyGround, transformOrigin: "50% 80%" }}>
        <Cue mood="rolling" brackets={false} className="size-full" />
      </div>
      <Undo2 data-undo style={box(68, 53, 5.5, 5.5)} className="text-muted-foreground" />
    </Stage>
  );
}

const SAID = [
  { say: "So,", seconds: 1.2, filler: true },
  { say: "um,", seconds: 1.6, filler: true },
  { say: "today", seconds: 1.2 },
  { say: "I want", seconds: 1.3 },
  { say: "to,", seconds: 0.8 },
  { say: "like,", seconds: 1.5, filler: true },
  { say: "show you", seconds: 1.6 },
  { say: "something", seconds: 1.8 },
  { say: "good.", seconds: 1.4 },
];
const FILLERS = SAID.flatMap(({ filler }, i) => (filler ? [i] : []));

/** Click a word and its piece of the clip closes up. Until someone does, it cuts its own fillers. */
function CutByWords() {
  const [cut, setCut] = useState(FILLERS);
  const { root, stop } = useLoop((tl) => {
    tl.call(() => setCut([]), undefined, 0.01);
    FILLERS.forEach((_, i) => tl.call(() => setCut(FILLERS.slice(0, i + 1)), undefined, 1.4 + i * 0.9));
    tl.to({}, { duration: 2.6 }, 3.4);
  });
  const gone = cut.reduce((sum, i) => sum + SAID[i].seconds, 0);
  const move = "duration-500 ease-out motion-safe:transition-[flex-grow,opacity]";

  return (
    <Stage ref={root} label="Click a word to cut it from the clip, and again to bring it back" onPointerEnter={stop} onFocus={stop}>
      <div style={box(4.5, 5, 91)} className="flex flex-wrap gap-x-[0.6cqw] gap-y-[0.8cqw]">
        {SAID.map(({ say }, i) => (
          <Toggle
            key={say}
            pressed={cut.includes(i)}
            onPressedChange={(on) => setCut((now) => (on ? [...now, i] : now.filter((n) => n !== i)))}
            aria-label={`Cut "${say}"`}
            className="relative cursor-pointer rounded-[1cqw] px-[1.3cqw] pt-[0.4cqw] pb-[1cqw] text-[8.4cqw] leading-[1.1] font-medium tracking-[-0.03em] outline-none hover:bg-secondary focus-visible:ring-3 focus-visible:ring-ring motion-safe:transition-colors data-pressed:text-muted-foreground data-pressed:[&>span]:scale-x-100"
          >
            {say}
            <span aria-hidden className="absolute inset-x-[1cqw] top-[56%] h-[0.8cqw] origin-left scale-x-0 rounded-full bg-primary duration-300 motion-safe:transition-transform" />
          </Toggle>
        ))}
      </div>
      <div aria-hidden style={box(5, 40, 90, 17)} className="rounded-[1.4cqw] border-[0.35cqw] border-dashed border-foreground/25" />
      <div aria-hidden style={box(5, 40, 90, 17)} className="flex">
        {SAID.map(({ say, seconds }, i) => (
          <div key={say} style={{ flexGrow: cut.includes(i) ? 0 : seconds }} className={cn("min-w-0 basis-0 overflow-hidden", move, cut.includes(i) && "opacity-0")}>
            <div className="mr-[0.6cqw] flex h-full flex-col overflow-hidden rounded-[1cqw] bg-foreground text-background">
              <div className="relative h-[10.5cqw] shrink-0">
                <Still slug="onehand" style={{ objectPosition: `${60 + i * 4}% 40%` }} />
              </div>
              <Wave n={Math.round(seconds * 7)} seed={i} className="min-h-0 flex-1 px-[0.8cqw] py-[0.8cqw]" />
            </div>
          </div>
        ))}
        <div style={{ flexGrow: gone }} className={cn("basis-0", move)} />
      </div>
    </Stage>
  );
}

type Clip = { id: string; name: string; lane: "title" | "film"; start: number; length: number };
type Part = "start" | "clip" | "end";
const SPAN = 24;
const SHORTEST = 2;
const CLIPS: Clip[] = [
  { id: "hello", name: "Title", lane: "title", start: 2, length: 7 },
  { id: "homy", name: "Blue clip", lane: "film", start: 0, length: 7 },
  { id: "onehand", name: "Yellow clip", lane: "film", start: 7, length: 8 },
  { id: "launchxd-trailer", name: "Orange clip", lane: "film", start: 15, length: 6 },
];
const lengths = (clips: Clip[]) => clips.reduce((sum, c) => sum + c.length, 0);

/** Moves a clip or one of its edges. It pushes its neighbours along, and stops when they have no room left. */
function change(clips: Clip[], id: string, part: Part, wanted: number) {
  const me = clips.find((c) => c.id === id);
  if (!me) return clips;
  const lane = clips.filter((c) => c.lane === me.lane).sort((a, b) => a.start - b.start);
  const at = lane.indexOf(me);
  const least = lengths(lane.slice(0, at));
  const most = SPAN - lengths(lane.slice(at + 1));
  const to = Math.round(wanted * 4) / 4;
  const end = me.start + me.length;
  let { start, length } = me;
  if (part === "clip") start = gsap.utils.clamp(least, most - length, to);
  if (part === "start") {
    start = gsap.utils.clamp(least, end - SHORTEST, to);
    length = end - start;
  }
  if (part === "end") length = gsap.utils.clamp(start + SHORTEST, most, to) - start;

  const starts = new Map([[id, start]]);
  let edge = start + length;
  for (const next of lane.slice(at + 1)) {
    const pushed = Math.max(next.start, edge);
    starts.set(next.id, pushed);
    edge = pushed + next.length;
  }
  edge = start;
  for (const before of lane.slice(0, at).reverse()) {
    edge = Math.min(before.start, edge - before.length);
    starts.set(before.id, edge);
  }
  return clips.map((c) => ({ ...c, start: starts.get(c.id) ?? c.start, length: c.id === id ? length : c.length }));
}

/** A timeline that works: drag a clip or an edge, or use the arrow keys. The picture above is what the playhead is on. */
function Timeline() {
  const [clips, setClips] = useState(CLIPS);
  const [head, setHead] = useState(10);
  const [mine, setMine] = useState(false);
  const touched = useRef(false);
  const rail = useRef<HTMLDivElement>(null);

  const { root } = useLoop((tl) => {
    const auto = { end: 15, next: 15 };
    const show = () => {
      if (!touched.current) setClips(CLIPS.map((c) => (c.id === "onehand" ? { ...c, length: auto.end - c.start } : c.id === "launchxd-trailer" ? { ...c, start: auto.next } : c)));
    };
    const slow = { duration: 0.8, ease: "power2.inOut" };
    const run = { at: 0 };
    tl.fromTo("[data-head]", { x: "0cqw" }, { x: "88cqw", duration: 8, ease: "none" }, 0)
      .to(run, { at: SPAN, duration: 8, ease: "none", onUpdate: () => setHead(Math.round(run.at * 4) / 4) }, 0)
      .fromTo("[data-hand]", { x: "20cqw", y: "14cqw", opacity: 0 }, { x: "0cqw", y: "0cqw", opacity: 1, duration: 0.6 }, 0.4)
      .to(auto, { end: 11, ...slow, onUpdate: show }, 1.2)
      .to("[data-hand]", { x: cqw((-4 / SPAN) * 88), ...slow }, 1.2)
      .to("[data-hand]", { x: cqw((3 / SPAN) * 88), duration: 0.5, ease: "power2.inOut" }, 2.2)
      .to(auto, { next: 11, ...slow, onUpdate: show }, 2.8)
      .to("[data-hand]", { x: cqw((-1 / SPAN) * 88), ...slow }, 2.8)
      .to(auto, { next: 15, ...slow, onUpdate: show }, 5.2)
      .to("[data-hand]", { x: cqw((3 / SPAN) * 88), ...slow }, 5.2)
      .to("[data-hand]", { x: cqw((-4 / SPAN) * 88), duration: 0.4, ease: "power2.inOut" }, 6)
      .to(auto, { end: 15, ...slow, onUpdate: show }, 6.4)
      .to("[data-hand]", { x: "0cqw", ...slow }, 6.4)
      .to("[data-hand]", { opacity: 0, duration: 0.3 }, 7.3);
  });

  const take = () => {
    touched.current = true;
    setMine(true);
  };
  const set = (id: string, part: Part, to: number) => {
    take();
    setClips((now) => change(now, id, part, to));
  };

  useGSAP(
    () => {
      const drags = gsap.utils.toArray<HTMLElement>("[data-part]", rail.current).map((el) => {
        let from = 0;
        const [drag] = Draggable.create(document.createElement("div"), {
          trigger: el,
          type: "x",
          dragClickables: true,
          cursor: el.dataset.part === "clip" ? "grab" : "ew-resize",
          activeCursor: el.dataset.part === "clip" ? "grabbing" : "ew-resize",
          onPress: () => {
            take();
            el.focus({ preventScroll: true });
            from = Number(el.getAttribute("aria-valuenow"));
          },
          onDrag: () => {
            const unit = (rail.current?.getBoundingClientRect().width || SPAN) / SPAN;
            set(el.dataset.of ?? "", el.dataset.part as Part, from + (drag.x - drag.startX) / unit);
          },
        });
        return drag;
      });
      return () => drags.forEach((drag) => drag.kill());
    },
    { scope: root },
  );

  const under = (lane: Clip["lane"]) => clips.find((c) => c.lane === lane && head >= c.start && head < c.start + c.length)?.id;
  const film = under("film");

  return (
    <Stage ref={root} label="A small timeline to try. Drag a clip or its edge, or use the arrow keys." onFocus={take}>
      <div aria-hidden style={box(24, 4.5, 52, 29.25)} className="overflow-hidden rounded-[1.4cqw] bg-secondary ring-1 ring-foreground/15">
        <div style={{ ...box(18.5, 7, 15, 15), ...onAnyGround }}>
          <Cue mood="asleep" className="size-full" />
        </div>
        {CLIPS.filter((c) => c.lane === "film").map(({ id }) => (
          <Still key={id} slug={id} className={cn(film !== id && "opacity-0")} />
        ))}
        <p style={box(3, 19.5)} className={cn("rounded-[1cqw] bg-ink px-[1.6cqw] pb-[0.8cqw] font-serif text-[6cqw] leading-[1.1] text-paper italic", !under("title") && "opacity-0")}>
          Hello
        </p>
      </div>
      <div ref={rail} style={box(6, 36.5, 88, 20.5)}>
        <span aria-hidden style={box(0, 0, 88, 8)} className="rounded-[1cqw] bg-foreground/8" />
        <span aria-hidden style={box(0, 9, 88, 11.5)} className="rounded-[1cqw] bg-foreground/8" />
        {clips.map((clip) => (
          <Block key={clip.id} clip={clip} onChange={set} />
        ))}
        <div aria-hidden data-head style={{ ...box(-0.3, -1.4, 0.6, 23), transform: `translateX(${(10 / SPAN) * 88}cqw)` }} className="pointer-events-none rounded-full bg-foreground ring-[0.3cqw] ring-background" />
        <div aria-hidden data-hand style={box((15 / SPAN) * 88 - 1, 14, 5, 5)} className="pointer-events-none opacity-0">
          <MousePointer2 className={cn("size-full fill-foreground stroke-background", mine && "invisible")} />
        </div>
      </div>
    </Stage>
  );
}

const NAMES: Record<Part, string> = { clip: "position", start: "start edge", end: "end edge" };

function Block({ clip, onChange }: { clip: Clip; onChange: (id: string, part: Part, to: number) => void }) {
  const { id, name, lane, start, length } = clip;
  const title = lane === "title";
  const end = start + length;

  const control = (part: Part) => {
    const value = part === "end" ? end : start;
    return {
      role: "slider",
      tabIndex: 0,
      "data-part": part,
      "data-of": id,
      "aria-label": `${name}, ${NAMES[part]}`,
      "aria-valuemin": 0,
      "aria-valuemax": SPAN,
      "aria-valuenow": value,
      "aria-valuetext": `Starts at ${start}, ends at ${end}, of ${SPAN}`,
      onKeyDown: (e: KeyboardEvent) => {
        const step = { ArrowLeft: -0.5, ArrowDown: -0.5, ArrowRight: 0.5, ArrowUp: 0.5 }[e.key];
        if (!step) return;
        e.preventDefault();
        onChange(id, part, value + step);
      },
    };
  };
  const edge = "absolute inset-y-0 z-1 flex w-[4.6cqw] touch-pan-y items-center justify-center outline-none focus-visible:ring-3 focus-visible:ring-ring rounded-[1cqw]";
  const grip = cn("h-1/2 w-[0.8cqw] rounded-full", title ? "bg-primary-foreground" : "bg-paper ring-[0.3cqw] ring-ink");

  return (
    <div style={{ ...box(0, title ? 0 : 9, undefined, title ? 8 : 11.5), left: `${(start / SPAN) * 100}%`, width: `${(length / SPAN) * 100}%` }} className="px-[0.25cqw]">
      <div className="relative size-full">
        <div {...control("clip")} className={cn("absolute inset-0 touch-pan-y overflow-hidden rounded-[1cqw] outline-none focus-visible:ring-3 focus-visible:ring-ring", title ? "bg-primary" : "bg-foreground")}>
          {title ? (
            <span className="absolute top-1/2 left-[5cqw] -translate-y-1/2 font-serif text-[4.4cqw] leading-none text-primary-foreground italic">Hello</span>
          ) : (
            <Still slug={id} className="pointer-events-none" />
          )}
        </div>
        <div {...control("start")} className={cn(edge, "left-0")}>
          <span className={grip} />
        </div>
        <div {...control("end")} className={cn(edge, "right-0")}>
          <span className={grip} />
        </div>
      </div>
    </div>
  );
}

const CAPTION = ["Now", "look", "at", "that", "light"];
/** where the title, zoom and caption blocks sit on the strip, in the order the playhead meets them */
const BLOCKS = [
  { x: 9, y: 46.5, w: 30, className: "bg-primary" },
  { x: 32, y: 50.2, w: 34, className: "bg-foreground" },
  { x: 60, y: 53.9, w: 33, className: "bg-muted-foreground" },
];

/** Three blocks drop under a shot. As the playhead reaches each, it does its work: a title, a zoom, a caption. */
function CaptionsTitlesZooms() {
  const { root } = useLoop((tl) => {
    const when = (x: number) => 1.5 + ((x - 6) / 88) * 4.4;
    const [title, zoom, caption] = BLOCKS.map(({ x }) => when(x));
    tl.set("[data-shot]", { scale: 1 }, 0)
      .fromTo("[data-block]", { y: "-56cqw", rotation: (i) => [-14, 10, -8][i] }, { y: "0cqw", rotation: 0, duration: 0.75, ease: "bounce.out", stagger: 0.2 }, 0.1)
      .fromTo("[data-head]", { opacity: 0 }, { opacity: 1, duration: 0.15 }, 1.35)
      .fromTo("[data-head]", { x: "0cqw" }, { x: "88cqw", duration: 4.4, ease: "none" }, 1.5)
      .fromTo("[data-letter]", { yPercent: 120, rotation: 12 }, { yPercent: 0, rotation: 0, duration: 0.6, stagger: 0.06, ease: "back.out(1.8)" }, title)
      .fromTo("[data-target]", { opacity: 0, scale: 2.4 }, { opacity: 1, scale: 1, duration: 0.6 }, zoom)
      .to("[data-shot]", { scale: 1.75, duration: 1.3, ease: "power3.inOut" }, zoom + 0.35)
      .to("[data-target]", { scale: 1.5, duration: 1.3, ease: "power3.inOut" }, zoom + 0.35)
      .fromTo("[data-word]", { opacity: 0, y: "1.6cqw", scale: 0.8 }, { opacity: 1, y: "0cqw", scale: 1, duration: 0.35, stagger: 0.2, ease: "back.out(2.5)" }, caption);
    BLOCKS.forEach(({ x }, i) => tl.to(`[data-block="${i}"]`, { scaleY: 1.35, duration: 0.14, repeat: 1, yoyo: true, ease: "sine.out" }, when(x)));
    tl.to("[data-word], [data-letter], [data-target], [data-head], [data-block]", { opacity: 0, duration: 0.35, ease: "none" }, 6.7).to("[data-shot]", { scale: 1, duration: 0.5, ease: "power2.inOut" }, 6.7);
  });

  return (
    <Stage ref={root}>
      <div style={box(6, 5, 88, 38)} className="overflow-hidden rounded-[1.8cqw] bg-ink text-paper">
        <div data-shot style={{ transform: "scale(1.75)", transformOrigin: "51% 55%" }} className="absolute inset-0">
          <Image src="/twilight.webp" alt="" fill sizes="(min-width: 1024px) 60vw, 100vw" draggable={false} className="object-cover object-bottom" />
        </div>
        <div data-target style={{ ...box(37, 14, 16, 10), transform: "scale(1.5)" }}>
          <Viewfinder className="text-paper [--corner:3.4cqw]" />
        </div>
        <p style={box(4, 1.5)} className="flex overflow-hidden pr-[1cqw] pb-[1cqw] font-serif text-[11cqw] leading-[1.05] tracking-[-0.03em] italic">
          {[..."Dusk"].map((letter) => (
            <span key={letter} data-letter className="inline-block">
              {letter}
            </span>
          ))}
        </p>
        <p style={{ ...box(0, 0), left: "auto", top: "auto", right: "3cqw", bottom: "2.5cqw" }} className="flex gap-[1cqw] rounded-[1cqw] text-[5cqw] leading-none font-semibold tracking-[-0.02em]">
          {CAPTION.map((word, i) => (
            <span key={word} data-word className={cn("inline-block rounded-[0.8cqw] px-[1cqw] pt-[0.6cqw] pb-[1.1cqw]", i === CAPTION.length - 1 ? "bg-flare text-ink" : "bg-ink")}>
              {word}
            </span>
          ))}
        </p>
      </div>
      {BLOCKS.map(({ x, y, w, className }, i) => (
        <span key={x} data-block={i} style={box(x, y, w, 3)} className={cn("rounded-[0.8cqw]", className)} />
      ))}
      <div data-head style={box(6, 45, 0.6, 13.5)} className="rounded-full bg-foreground opacity-0" />
    </Stage>
  );
}

const REEL = [
  { focus: "85% 40%", size: 1 },
  { focus: "8% 100%", size: 1.7 },
  { focus: "100% 0%", size: 2 },
];
const SPOKEN = ["starting", "a", "photo-sharing", "company"];

/** The video climbs out of a post, unrolls into footage, and its sound and words come out after it. */
function VideoFromAPost() {
  const { root } = useLoop((tl) => {
    tl.fromTo("[data-post]", { y: "62cqw", rotation: 6 }, { y: "0cqw", rotation: -5, duration: 0.8, ease: "back.out(1.2)" }, 0)
      .fromTo("[data-frame]", { opacity: 0 }, { opacity: 1, duration: 0.01 }, 0.85)
      .fromTo("[data-inside]", { opacity: 1 }, { opacity: 0, duration: 0.01 }, 0.87)
      .fromTo("[data-frame]", { x: (i) => cqw(-30.3 - i * 23), y: "13.5cqw", rotation: -5, scale: 1.23 }, { x: (i) => cqw(-12 - i * 23), y: "4cqw", rotation: 7, scale: 1.35, duration: 0.55, ease: "power2.out" }, 1)
      .fromTo("[data-play]", { scale: 1 }, { scale: 0, duration: 0.3, ease: "back.in(2)" }, 1)
      .to("[data-frame]", { x: "0cqw", duration: 0.9, ease: "back.out(1.1)" }, 1.6)
      .to("[data-frame]", { y: "0cqw", rotation: 0, scale: 1, duration: 0.6, stagger: 0.08 }, 1.6)
      .fromTo("[data-bar]", { scaleY: 0 }, { scaleY: 1, duration: 0.5, stagger: 0.02, ease: "back.out(2.5)" }, 2.2)
      .fromTo("[data-word]", { opacity: 0, y: "-6cqw" }, { opacity: 1, y: "0cqw", duration: 0.45, stagger: 0.28, ease: "back.out(1.8)" }, 2.9)
      .to("[data-bar]", { scaleY: 0.45, duration: 0.22, stagger: { each: 0.03, repeat: 1, yoyo: true }, ease: "sine.inOut" }, 3.4)
      .to("[data-post]", { rotation: -3, duration: 0.7, ease: "sine.inOut", repeat: 1, yoyo: true }, 3.2)
      .to("[data-frame], [data-bar], [data-word]", { opacity: 0, duration: 0.35, ease: "none" }, 6)
      .to("[data-post]", { y: "62cqw", rotation: -12, duration: 0.6, ease: "power2.in" }, 6);
  });

  return (
    <Stage ref={root}>
      <div data-post style={{ ...box(5, 7, 33, 48), transform: "rotate(-5deg)" }} className="rounded-[2cqw] border bg-secondary">
        <span style={box(3, 3, 6, 6)} className="rounded-full bg-primary" />
        <span style={box(11, 3.8, 11, 1.5)} className="rounded-full bg-foreground" />
        <span style={box(11, 6.8, 7, 1.2)} className="rounded-full bg-foreground/30" />
        <span style={box(3, 12, 26, 1.3)} className="rounded-full bg-foreground/30" />
        <span style={box(3, 14.8, 18, 1.3)} className="rounded-full bg-foreground/30" />
        <span style={box(3, 19, 27, 18)} className="rounded-[1.2cqw] border-[0.35cqw] border-dashed border-foreground/35" />
        <div data-inside style={box(3, 19, 27, 18)} className="overflow-hidden rounded-[1.2cqw] opacity-0">
          <Still slug="onehand" style={{ objectPosition: REEL[0].focus }} />
        </div>
        {[3, 12, 21].map((x) => (
          <span key={x} style={box(x, 41, 5, 2.4)} className="rounded-full bg-foreground/20" />
        ))}
      </div>

      {REEL.map(({ focus, size }, i) => (
        <div key={focus} data-frame style={{ ...box(41 + i * 23, 14, 22, 15), zIndex: REEL.length - i }} className="overflow-hidden rounded-[1.2cqw] ring-1 ring-foreground/20">
          <div className="absolute inset-0" style={{ transform: `scale(${size})`, transformOrigin: focus }}>
            <Still slug="onehand" style={{ objectPosition: focus }} />
          </div>
          {i === 0 && (
            <svg data-play viewBox="0 0 20 20" style={{ ...box(7.5, 4, 7, 7), transform: "scale(0)" }} className="rounded-full bg-paper text-ink">
              <path d="M8 6v8l6-4Z" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
            </svg>
          )}
        </div>
      ))}
      <Wave n={44} seed={1} style={box(41, 31, 68, 8)} className="text-primary" />
      <p style={box(41, 42, 56)} className="flex flex-wrap gap-x-[1.4cqw] text-[5.2cqw] leading-[1.15] font-medium tracking-[-0.03em]">
        {SPOKEN.map((word) => (
          <span key={word} data-word className="inline-block">
            {word}
          </span>
        ))}
      </p>
    </Stage>
  );
}

export const edit: Demos = {
  "edit-it-for-me": EditItForMe,
  "cut-by-words": CutByWords,
  timeline: Timeline,
  "captions-titles-zooms": CaptionsTitlesZooms,
  "video-from-a-post": VideoFromAPost,
};
