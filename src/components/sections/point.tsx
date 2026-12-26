"use client";

import { ArrowUp, Undo2 } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { Accent, Viewfinder } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { GooeyTextReveal } from "@/components/ui/gooey-text-reveal";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

type Part = "words" | "ball" | "ground";
type Look = { type: "plain" | "italic"; ball: "blue" | "flare"; size: "small" | "big"; ground: "paper" | "dusk" | "dark" };
type Change = { say: string; done: string; look?: Partial<Look>; play?: "words" | "drop" };

const FIRST: Look = { type: "plain", ball: "blue", size: "small", ground: "paper" };
const NAMES: Record<Part, string> = { words: "The headline", ball: "The dot", ground: "The background" };
const CHANGES: Record<Part, Change[]> = {
  words: [
    { say: "Bring this in word by word", done: "Each word now rises on its own beat.", play: "words" },
    { say: "Set it in an italic serif", done: "The headline is in Source Serif, italic.", look: { type: "italic" } },
  ],
  ball: [
    { say: "Drop it in like it has weight", done: "It falls, lands and settles after two bounces.", play: "drop" },
    { say: "Make it orange and much bigger", done: "Orange, and three times the size.", look: { ball: "flare", size: "big" } },
  ],
  ground: [
    { say: "Put it at dusk", done: "The scene is at dusk, with white type so it still reads.", look: { ground: "dusk" } },
    { say: "Turn the lights off", done: "Dark ground, light type.", look: { ground: "dark" } },
  ],
};

/** A small film to try the idea on: pick a part, say a change, undo it. */
export function Point() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const finder = useRef<HTMLSpanElement>(null);
  const [part, setPart] = useState<Part>("words");
  const [steps, setSteps] = useState<{ look: Look; done: string }[]>([]);
  const look = steps.at(-1)?.look ?? FIRST;

  // the brackets fly to what is picked, and follow it when it changes size
  useGSAP(
    () => {
      const place = (duration: number) => {
        const box = stage.current?.getBoundingClientRect();
        const target = stage.current?.querySelector(`[data-part="${part}"]`)?.getBoundingClientRect();
        if (!box || !target) return;
        const pad = part === "ground" ? -14 : 12;
        gsap.to(finder.current, {
          x: target.left - box.left - pad,
          y: target.top - box.top - pad,
          width: target.width + pad * 2,
          height: target.height + pad * 2,
          duration: window.matchMedia(MOTION).matches ? duration : 0,
          ease: "power3.out",
          overwrite: true,
        });
      };
      place(0.45);
      let first = true;
      const resize = new ResizeObserver(() => {
        if (!first) place(0.2);
        first = false;
      });
      stage.current?.querySelectorAll("[data-part]").forEach((el) => resize.observe(el));
      return () => resize.disconnect();
    },
    { dependencies: [part, look], scope: root },
  );

  const say = (change: Change) => {
    setSteps((s) => [...s, { look: { ...look, ...change.look }, done: change.done }]);
    const box = stage.current;
    if (!box || !window.matchMedia(MOTION).matches) return;
    if (change.play === "words") {
      gsap.fromTo(box.querySelectorAll("[data-word]"), { yPercent: 70, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.6, stagger: 0.16, ease: "power3.out" });
    }
    if (change.play === "drop") gsap.fromTo(box.querySelector("[data-ball]"), { y: -box.offsetHeight }, { y: 0, duration: 1.2, ease: "bounce.out" });
  };

  const light = look.ground === "paper";
  const pick = (p: Part) => ({
    "data-part": p,
    "aria-pressed": part === p,
    "aria-label": `Pick ${NAMES[p].toLowerCase()}`,
    onClick: () => setPart(p),
  });

  return (
    <section id="point" ref={root} className="gutter py-28 sm:py-40">
      <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)] lg:items-end">
        <div>
          <GooeyTextReveal mode="scroll">
            <h2 className="text-title font-medium">
              Point at it.<br /> <Accent>Say</Accent> it.
            </h2>
          </GooeyTextReveal>
          <p className="mt-6 max-w-[40ch] text-lede text-muted-foreground">
            Every part of a film can be clicked and changed in plain words. Try it on this one.
          </p>

          <div className="mt-10">
            <p className="flex items-center justify-between text-sm">
              <span>{NAMES[part]}</span>
              <Button variant="ghost" size="sm" disabled={!steps.length} onClick={() => setSteps((s) => s.slice(0, -1))}>
                <Undo2 /> Undo
              </Button>
            </p>
            <ul className="mt-3 grid gap-2">
              {CHANGES[part].map((change) => (
                <li key={change.say}>
                  <Button variant="outline" size="say" onClick={() => say(change)}>
                    {change.say}
                    <ArrowUp className="text-flare" />
                  </Button>
                </li>
              ))}
            </ul>
            <p role="status" className="mt-4 min-h-12 text-sm text-muted-foreground">
              {steps.at(-1)?.done ?? "Click the headline, the dot or the background."}
            </p>
          </div>
        </div>

        <div ref={stage} className="@container relative aspect-video overflow-hidden rounded-lg max-lg:order-first">
          <button {...pick("ground")} className={cn("absolute inset-0 cursor-pointer transition-colors duration-500 outline-none", light ? "bg-paper" : "bg-black")}>
            <Image
              src="/twilight.webp"
              alt=""
              fill
              sizes="(min-width: 1024px) 60vw, 100vw"
              className={cn("object-cover transition-opacity duration-700", look.ground === "dusk" ? "opacity-100" : "opacity-0")}
            />
          </button>
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center gap-[2cqw]">
            <button
              {...pick("words")}
              className={cn(
                "pointer-events-auto cursor-pointer text-[11cqw] leading-none font-medium tracking-[-0.045em] whitespace-nowrap transition-colors duration-500 outline-none",
                light ? "text-ink" : "text-paper",
                look.type === "italic" && "font-serif font-normal italic",
              )}
            >
              {["Too", "many", "tabs"].map((word) => (
                <span key={word} data-word className="mr-[0.22em] inline-block last:mr-0">
                  {word}
                </span>
              ))}
            </button>
            <button
              {...pick("ball")}
              data-ball
              className={cn(
                "pointer-events-auto shrink-0 cursor-pointer self-center rounded-full transition-[width,height,background-color] duration-500 outline-none",
                look.size === "big" ? "size-[15cqw]" : "size-[5cqw] translate-y-[2.5cqw]",
                look.ball === "flare" ? "bg-flare" : "bg-[#9cc7ff]",
              )}
            />
          </div>
          <span ref={finder} aria-hidden className="pointer-events-none absolute top-0 left-0">
            <Viewfinder />
          </span>
        </div>
      </div>
    </section>
  );
}
