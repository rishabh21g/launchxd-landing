"use client";

import { Coffee, Heart, Laptop, Volume2, VolumeX } from "lucide-react";
import Image from "next/image";
import { type CSSProperties, useRef, useState } from "react";
import { Accent, Viewfinder } from "@/components/brand";
import { Command } from "@/components/command";
import { Cue } from "@/components/cue/cue";
import { Button } from "@/components/ui/button";
import { still, video } from "@/lib/films";
import { gsap, MOTION, ScrollTrigger, STILL, useGSAP } from "@/lib/gsap";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

/** What the headline's chip rolls through. `crops` are stills, one or two; without any it shows a waveform. */
const MAKES: { word: string; crops: { film: string; crop?: string }[] }[] = [
  { word: "launch trailers", crops: [{ film: "homy" }] },
  { word: "motion graphics", crops: [{ film: "contextdev" }] },
  { word: "sound design", crops: [] },
  { word: "captions", crops: [{ film: "deepline", crop: "object-[50%_85%]" }] },
  { word: "inspiration", crops: [{ film: "traxy" }, { film: "godraw" }] },
  { word: "podcast clips", crops: [{ film: "onehand" }] },
  { word: "kinetic type", crops: [{ film: "claude56" }] },
  { word: "talking heads", crops: [{ film: "deepline", crop: "object-top" }] },
];
const WAVE = [0.35, 0.7, 1, 0.55, 0.85, 0.4, 0.65];

/** What it makes, inside the headline. It rolls to the next one, and its width follows the word. */
function Chip() {
  const chip = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        const items = gsap.utils.toArray<HTMLElement>("[data-make]", chip.current);
        // In em, so that the width still fits after a resize.
        const width = (item: HTMLElement) => `${item.offsetWidth / parseFloat(getComputedStyle(item).fontSize)}em`;
        gsap.set(items, { autoAlpha: 1, yPercent: (i) => (i ? 110 : 0) });
        const scrollTrigger = { trigger: chip.current?.closest("section"), start: "top bottom", end: "30% top", toggleActions: "play pause play pause" };
        gsap.to("[data-bar]", { scaleY: (i) => 1.25 - WAVE[i], duration: 0.32, ease: "sine.inOut", stagger: { each: 0.09, repeat: -1, yoyo: true }, scrollTrigger });
        const tl = gsap.timeline({
          repeat: -1,
          defaults: { duration: 0.6, ease: "power3.inOut", immediateRender: false },
          scrollTrigger,
        });
        items.forEach((item, i) => {
          const next = items[(i + 1) % items.length];
          const at = i * 2.2 + 1.6;
          tl.fromTo(item, { yPercent: 0 }, { yPercent: -110 }, at)
            .fromTo(next, { yPercent: 110 }, { yPercent: 0 }, at)
            .fromTo(chip.current, { width: () => width(item) }, { width: () => width(next) }, at);
        });
      });
    },
    { scope: chip },
  );

  return (
    <span ref={chip} className="relative inline-flex h-[1.28em] overflow-hidden rounded-full bg-flare align-middle text-[0.72em] tracking-[-0.035em] text-ink">
      {MAKES.map(({ word, crops }, i) => (
        <span key={word} data-make className={cn("flex h-full w-max shrink-0 items-center gap-[0.22em] pr-[0.42em] pl-[0.16em]", i > 0 && "invisible absolute top-0 left-0")}>
          {crops.length ? (
            <span className="flex shrink-0">
              {crops.map(({ film, crop }, n) => (
                <span
                  key={film}
                  className={cn("relative h-[0.96em] overflow-hidden rounded-full", crops.length > 1 ? "aspect-square" : "aspect-video", n > 0 && "-ml-[0.3em] ring-[0.05em] ring-flare")}
                >
                  <Image src={still(film)} alt="" fill sizes="144px" loading="eager" className={cn("object-cover", crop)} />
                </span>
              ))}
            </span>
          ) : (
            <span className="flex aspect-video h-[0.96em] shrink-0 items-center justify-center gap-[0.09em] rounded-full bg-ink">
              {WAVE.map((height, n) => (
                <span key={n} data-bar className="h-[0.6em] w-[0.08em] rounded-full bg-paper" style={{ transform: `scaleY(${height})` }} />
              ))}
            </span>
          )}
          {word}
        </span>
      ))}
    </span>
  );
}

type Clip = {
  film: string;
  /** across the stage, 0 to 100 */
  x: number;
  /** how far down its fall it starts, 0 to 1 */
  at: number;
  /** 0 is far and small, 1 is near and large */
  depth: number;
  /** resting angles round x, y and z */
  tilt: [number, number, number];
  square?: boolean;
  /** left out on phones */
  wide?: boolean;
};

const CLIPS: Clip[] = [
  { film: "homy", x: 20, at: 0.4, depth: 1, tilt: [14, 26, -9] },
  { film: "onehand", x: 81, at: 0.52, depth: 1, tilt: [10, -24, 8] },
  { film: "traxy", x: 6, at: 0.68, depth: 0.7, tilt: [-16, 30, 7] },
  { film: "skydive", x: 95, at: 0.24, depth: 0.7, tilt: [18, -32, -7] },
  { film: "deepline", x: 33, at: 0.66, depth: 0.55, tilt: [-12, 22, 10], square: true },
  { film: "escape", x: 67, at: 0.3, depth: 0.5, tilt: [20, -18, -12], wide: true },
  { film: "jellykit", x: 66, at: 0.8, depth: 0.45, tilt: [-18, -20, 9], wide: true },
  { film: "godraw", x: 34, at: 0.16, depth: 0.35, tilt: [16, 24, 12], wide: true },
  { film: "tryzen", x: 8, at: 0.2, depth: 0.25, tilt: [22, 20, -14] },
  { film: "o11", x: 92, at: 0.78, depth: 0.25, tilt: [-20, -24, 13] },
  { film: "claude56", x: 42, at: 0.92, depth: 0.1, tilt: [14, 16, -8] },
  { film: "contextdev", x: 58, at: 0.06, depth: 0.1, tilt: [-14, -16, 8] },
];

/** Where a clip is in its fall, as a percentage of the field's height. */
const fall = (t: number) => 10 + 105 * t;
const fade = (clip: Clip, t: number) => Math.min(1, t / 0.18, (1 - t) / 0.12) * (0.5 + 0.5 * clip.depth);
const pose = ({ tilt }: Clip, t: number, x = 0, y = 0, scale = 1, spin = 0) => {
  const turn = (t - 0.5) * 44;
  return `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) perspective(800px) rotateX(${(tilt[0] + turn).toFixed(2)}deg) rotateY(${(tilt[1] - turn).toFixed(2)}deg) rotateZ(${(tilt[2] + turn / 4 + spin).toFixed(2)}deg) scale(${scale.toFixed(3)})`;
};

const GULP = 1.12; // how much Cue swells when it has taken the clips in
const EDGE = 10; // how far the brackets stand off the film
const FILM = { "--film": "min(86vw, (100svh - 220px) * 16 / 9, 80rem)" } as CSSProperties;

/** Cue sleeps while films drift down round it. Scrolling wakes it: it pulls them in, and its brackets open on the trailer. */
export function Opening() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const [act, setAct] = useState<"asleep" | "awake" | "open">("asleep");
  const [sound, setSound] = useState(false);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add(STILL, () => {
        const film = player.current;
        if (!film) return;
        film.controls = true;
        return () => {
          film.controls = false;
        };
      });

      media.add(MOTION, () => {
        const q = gsap.utils.selector(root);
        const [field, cue, screen, caption, frame] = ["field", "cue", "screen", "caption", "frame"].map((name) => q(`[data-${name}]`)[0] as HTMLElement);
        const clips = q("[data-clip]") as HTMLElement[];
        const scene = { pull: 0, open: 0 };
        const pointer = { x: -9999, y: -9999 };
        const pushed = CLIPS.map(() => ({ x: 0, y: 0 }));
        let time = 0;

        /** A box on the stage, without its transforms. */
        const box = (el: HTMLElement) => {
          let [left, top] = [0, 0];
          for (let at: HTMLElement | null = el; at && at !== stage.current; at = at.offsetParent as HTMLElement | null) {
            left += at.offsetLeft;
            top += at.offsetTop;
          }
          return { left, top, width: el.offsetWidth, height: el.offsetHeight };
        };
        const measure = () => ({ field: box(field), cue: box(cue), screen: box(screen), caption: box(caption) });
        let at = measure();

        const drawClips = (ease: number) => {
          const middle = { x: at.cue.left + at.cue.width / 2 - at.field.left, y: at.cue.top + at.cue.height / 2 - at.field.top };
          clips.forEach((el, i) => {
            const clip = CLIPS[i];
            const t = (clip.at + time / (27 - 8 * clip.depth)) % 1;
            const x = (at.field.width * clip.x) / 100;
            const y = (at.field.height * fall(t)) / 100;
            const near = [x - pointer.x + at.field.left, y - pointer.y + at.field.top];
            const far = Math.hypot(near[0], near[1]) || 1;
            const push = (Math.max(0, 1 - far / 280) * (30 + 50 * clip.depth)) / far;
            pushed[i].x += (near[0] * push - pushed[i].x) * ease;
            pushed[i].y += (near[1] * push - pushed[i].y) * ease;
            // The clips go in one after another, slowly and then all at once.
            const pull = gsap.utils.clamp(0, 1, scene.pull * 1.5 - (i / clips.length) * 0.5) ** 2;
            const rest = (at.field.height * fall(clip.at)) / 100;
            el.style.transform = pose(clip, t, (middle.x - x) * pull + pushed[i].x * (1 - pull), y - rest + (middle.y - y) * pull + pushed[i].y * (1 - pull), 1 - 0.85 * pull, pull * (clip.x < 50 ? 120 : -120));
            el.style.opacity = (fade(clip, t) * Math.min(1, (1 - pull) * 4)).toFixed(3);
          });
        };

        const drawFrame = () => {
          const swell = (at.cue.width * (GULP - 1)) / 2;
          const mix = (from: number, to: number) => from + (to - from) * scene.open;
          const left = mix(at.cue.left - swell, at.screen.left - EDGE);
          const top = mix(at.cue.top - swell, at.screen.top - EDGE);
          const width = mix(at.cue.width * GULP, at.screen.width + EDGE * 2);
          const height = mix(at.cue.height * GULP, at.screen.height + EDGE * 2);
          Object.assign(frame.style, { left: `${left}px`, top: `${top}px`, width: `${width}px`, height: `${height}px` });
          // The film shows only inside the brackets.
          const x = left + EDGE - at.screen.left;
          const y = top + EDGE - at.screen.top;
          screen.style.clipPath = `inset(${y}px ${at.screen.width - x - width + EDGE * 2}px ${at.screen.height - y - height + EDGE * 2}px ${x}px round 6px)`;
        };

        const tick = (_: number, delta: number) => {
          time += Math.min(delta, 100) / 1000;
          drawClips(1 - 0.93 ** (delta / 16.7));
        };
        const move = (e: PointerEvent) => {
          if (e.pointerType !== "mouse" || !stage.current) return;
          const { left, top } = stage.current.getBoundingClientRect();
          pointer.x = e.clientX - left;
          pointer.y = e.clientY - top;
        };
        const leave = () => {
          pointer.x = pointer.y = -9999;
        };
        const area = root.current;
        area?.addEventListener("pointermove", move);
        area?.addEventListener("pointerleave", leave);

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true },
        });
        const seat = () => {
          const now = measure();
          return {
            x: now.caption.left + 22 - now.cue.left - now.cue.width / 2,
            y: now.caption.top + now.caption.height / 2 - now.cue.top - now.cue.height / 2,
            scale: 44 / now.cue.width,
          };
        };
        tl.to("[data-words]", { y: -140, duration: 0.22, ease: "power1.in" }, 0.02)
          .to("[data-words]", { autoAlpha: 0, duration: 0.16 }, 0.06)
          .to(scene, { pull: 1, duration: 0.3 }, 0.05)
          .to(cue, { scale: GULP, duration: 0.12, ease: "power2.out" }, 0.24)
          .set(frame, { autoAlpha: 1 }, 0.36)
          .to(screen, { autoAlpha: 1, duration: 0.05 }, 0.36)
          .to(scene, { open: 1, duration: 0.34, ease: "power2.inOut" }, 0.36)
          .to(cue, { x: () => seat().x, y: () => seat().y, scale: () => seat().scale, duration: 0.3, ease: "power2.inOut" }, 0.4)
          .to(caption, { autoAlpha: 1, duration: 0.06 }, 0.68)
          .to({}, { duration: 0.26 }, 0.74)
          .eventCallback("onUpdate", () => {
            const p = tl.progress();
            setAct(p < 0.05 ? "asleep" : p < 0.36 ? "awake" : "open");
            drawFrame();
          });

        // The clips fall only while the section is on screen.
        ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onRefresh: () => {
            at = measure();
            drawFrame();
          },
          onToggle: (self) => (self.isActive ? gsap.ticker.add(tick) : gsap.ticker.remove(tick)),
        });
        ScrollTrigger.create({
          trigger: root.current,
          start: "25% top",
          end: "bottom 10%",
          onToggle: (self) => (self.isActive ? player.current?.play().catch(() => {}) : player.current?.pause()),
        });

        return () => {
          gsap.ticker.remove(tick);
          area?.removeEventListener("pointermove", move);
          area?.removeEventListener("pointerleave", leave);
          player.current?.pause();
          screen.style.clipPath = "";
          clips.forEach((el, i) => {
            el.style.transform = pose(CLIPS[i], CLIPS[i].at);
            el.style.opacity = fade(CLIPS[i], CLIPS[i].at).toFixed(3);
          });
          setAct("asleep");
        };
      });
    },
    { scope: root },
  );

  return (
    <section id="opening" ref={root} className="ground-ink relative motion-safe:h-[260svh]">
      <div ref={stage} className="relative overflow-hidden motion-safe:sticky motion-safe:top-0 motion-safe:h-svh">
        <div className="pointer-events-none relative z-10 flex min-h-svh flex-col motion-safe:h-svh">
          <div data-words className="gutter pointer-events-auto relative z-10 flex flex-col items-center pt-[max(6.5rem,13svh)] text-center">
            <h1 className="text-[clamp(2.375rem,6.4vw,5.75rem)] leading-[1.1] font-medium tracking-[-0.035em]">
              <span className="sr-only">
                Your agentic AI video editor for launch trailers, motion graphics, sound design, captions, inspiration, podcast clips, kinetic type and talking heads.
              </span>
              <span aria-hidden className="block whitespace-nowrap">
                <span className="block">
                  Your agentic AI <br className="sm:hidden" />
                  video <Accent>editor</Accent>
                </span>
                <span className="block">
                  for <Chip />
                </span>
              </span>
            </h1>
            <p className="mt-4 max-w-[64ch] text-lede text-balance text-muted-foreground sm:mt-5">
              Describe it, watch it get made, and point at anything to change it. Runs on the Claude subscription you already have.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 sm:mt-6">
              <Command />
              <div className="flex flex-wrap items-center justify-center gap-2 max-sm:w-full">
                <a href={SITE.repo} className="mr-1 text-sm underline decoration-foreground/40 underline-offset-4 hover:decoration-flare sm:mr-3">
                  GitHub
                </a>
                <Button variant="outline" nativeButton={false} render={<a href={SITE.sponsor} role="link" />}>
                  <Heart /> Sponsor us
                </Button>
                <Button variant="outline" nativeButton={false} render={<a href={SITE.chai} role="link" />}>
                  <Coffee /> Buy me a chai
                </Button>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <Laptop aria-hidden className="size-4" /> Or get the Mac app
              </span>
              <Command command={SITE.macCommand} />
            </div>
          </div>

          <div aria-hidden className="relative min-h-32 flex-1">
            <div data-field className="absolute inset-0 mask-t-from-88% mask-x-from-88%">
              {CLIPS.map((clip) => (
                <div
                  key={clip.film}
                  data-clip
                  className={cn("absolute overflow-hidden rounded-md bg-card", clip.square ? "aspect-square" : "aspect-video", clip.wide && "max-sm:hidden")}
                  style={{
                    left: `${clip.x}%`,
                    top: `${fall(clip.at).toFixed(2)}%`,
                    width: `clamp(${4.5 + 3 * clip.depth}rem, ${(clip.square ? 0.65 : 1) * (6 + 9 * clip.depth)}vw, ${7 + 9 * clip.depth}rem)`,
                    opacity: fade(clip, clip.at).toFixed(3),
                    transform: pose(clip, clip.at),
                  }}
                >
                  <Image src={still(clip.film)} alt="" fill sizes="(min-width: 640px) 16vw, 8rem" loading="eager" className="object-cover" />
                </div>
              ))}
            </div>
            <div className="absolute inset-x-0 top-5 bottom-5 flex items-center justify-center lg:bottom-22">
              <div data-cue className="aspect-square h-[min(100%,17rem,46vw)]">
                <Cue mood={act === "asleep" ? "asleep" : "showing"} brackets={act !== "open"} className="size-full" />
              </div>
            </div>
          </div>
        </div>

        <figure
          style={FILM}
          className="relative mx-auto my-16 w-(--film) motion-safe:absolute motion-safe:inset-x-0 motion-safe:top-[max(4.75rem,50svh-var(--film)*9/32-2.25rem)] motion-safe:my-0"
        >
          <div data-screen className="aspect-video overflow-hidden rounded-sm bg-black motion-safe:invisible motion-safe:opacity-0">
            <video
              ref={player}
              className="size-full object-cover"
              src={video("launchxd-trailer")}
              poster={still("launchxd-trailer")}
              muted={!sound}
              loop
              playsInline
              preload="none"
              aria-label="The LaunchXd trailer"
            />
          </div>
          <figcaption data-caption className="mt-5 flex min-h-11 items-center justify-between gap-4 text-sm text-muted-foreground motion-safe:invisible motion-safe:pl-14 motion-safe:opacity-0">
            <p>Our own trailer, 12 seconds, made with LaunchXd.</p>
            <Button variant="outline" className="motion-reduce:hidden" onClick={() => setSound((on) => !on)}>
              {sound ? <Volume2 /> : <VolumeX />}
              {sound ? "Mute" : "Sound on"}
            </Button>
          </figcaption>
        </figure>
        <div data-frame aria-hidden className="pointer-events-none invisible absolute motion-reduce:hidden">
          <Viewfinder className="text-foreground" />
        </div>
      </div>
    </section>
  );
}
