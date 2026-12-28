"use client";

import { ArrowRight, AudioLines, Clapperboard, Download, Palette, Sparkles, WandSparkles } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { PHONE } from "@/components/app/fit";
import { Cue } from "@/components/cue/cue";
import { DESIGN, Editor } from "@/components/editor/editor";
import { FINISHED, LENGTH, momentAt, same, STEPS_AT, TO_FILM } from "@/components/editor/moment";
import { Preview } from "@/components/preview";
import { StepNav } from "@/components/sections/step-nav";
import { buttonVariants } from "@/components/ui/button";
import { GooeyTextReveal } from "@/components/ui/gooey-text-reveal";
import { gsap, MOTION, type ScrollTrigger, useGSAP } from "@/lib/gsap";
import type { Mood } from "@/lib/site";
import { cn } from "@/lib/utils";

const ROOMS = [
  { icon: Clapperboard, slug: "launch-films", name: "Launch trailers", text: "Describe the product, add its link, and watch the film appear scene by scene." },
  { icon: Sparkles, slug: "inspiration", name: "Inspiration", text: "Paste a post from X, YouTube, LinkedIn or Instagram. Its pace and layout carry over, never its frames." },
  { icon: WandSparkles, slug: "edit-it-for-me", name: "Edit it for me", text: "One press cuts your video and adds captions, titles, zooms, music and sound. One undo takes it back." },
  { icon: Palette, slug: "brand-research", name: "Your brand", text: "Give your website. It learns your look, your customers and your competitors, and suggests what to post next." },
  { icon: AudioLines, slug: "sound", name: "Sound", text: "Effects land on the cut, music stays under the voice, and loudness is checked." },
  { icon: Download, slug: "export", name: "Export", text: "Up to 4K and 120 fps, with motion blur, saved to any folder on your computer." },
];

type Step = { mood: Mood; perch: number; title: string; text: string };
const STEPS: Step[] = [
  {
    mood: "listening",
    perch: 38,
    title: "Say what you want",
    text: "Describe your launch in the chat, the way you would tell a friend.",
  },
  {
    mood: "rolling",
    perch: 58,
    title: "Show it a post you like",
    text: "Paste a link from YouTube, X, LinkedIn or Instagram. Its pace and look carry over, never its frames.",
  },
  {
    mood: "showing",
    perch: 82,
    title: "Watch it being made",
    text: "The film appears scene by scene, in the same window, while the agents work.",
  },
];

const NAMES = ["Say what you want", "Show it a post you like", "Watch it being made"];

/** How long a move of the camera or of the words takes, in timeline seconds. */
const MOVE = 0.55;

const design = (small?: boolean) => (small ? { width: DESIGN.small, height: 387 } : { width: DESIGN.wide, height: 720 });

/** Each view is the top left corner to show, in the editor's own pixels, and how far to zoom in: the chat, the film, all of it. */
type View = { x: number; y: number; zoom: number };
const WIDE: View[] = [
  { x: 0, y: 720 - 720 / 1.9, zoom: 1.9 },
  { x: 282, y: 142, zoom: 1.7 },
  { x: 0, y: 0, zoom: 1 },
];
const NARROW: View[] = [
  { x: 0, y: 0, zoom: 1 },
  { x: 400, y: 0, zoom: 1 },
  { x: 400, y: 0, zoom: 1 },
];

/** Three steps, and the editor doing what they say. */
function Scene() {
  const root = useRef<HTMLDivElement>(null);
  const scroll = useRef<ScrollTrigger>(undefined);
  const [step, setStep] = useState(0);
  const [now, setNow] = useState(FINISHED);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add({ motion: MOTION, small: PHONE }, (context) => {
        if (!context.conditions?.motion) return;
        const { small } = context.conditions;
        const views = small ? NARROW : WIDE;
        const { width, height } = design(small);
        // not on a layer of its own: a browser may scale such a layer's picture instead of drawing the text again
        const camera = ({ x, y, zoom }: View) => ({ scale: zoom, xPercent: (-x / width) * 100 * zoom, yPercent: (-y / height) * 100 * zoom, transformOrigin: "0 0", force3D: false });
        const show = (time: number) => {
          const next = momentAt(time);
          setNow((last) => (same(last, next) ? last : next));
          setStep(STEPS_AT.findLastIndex((at, i) => i === 0 || time >= at + MOVE / 2));
        };

        const tl = gsap.timeline({
          defaults: { duration: MOVE, ease: "power2.inOut", immediateRender: false },
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.5 },
          onUpdate: () => show(tl.time()),
        });
        show(0);
        gsap.set("[data-camera]", camera(views[0]));
        gsap.set("[data-perch]", { xPercent: STEPS[0].perch });
        gsap.set("[data-step]:not(:first-child)", { opacity: 0 });
        tl.fromTo("[data-camera]", camera(views[0]), camera(views[1]), TO_FILM).fromTo("[data-camera]", camera(views[1]), camera(views[2]), STEPS_AT[2]);
        STEPS_AT.forEach((at, i) => {
          if (i === 0) return;
          tl.fromTo("[data-perch]", { xPercent: STEPS[i - 1].perch }, { xPercent: STEPS[i].perch }, at)
            .fromTo("[data-hop]", { yPercent: 0, rotation: 0 }, { yPercent: -45, rotation: 14, duration: MOVE / 2, ease: "power2.out", repeat: 1, yoyo: true }, at)
            .fromTo(`[data-step="${i - 1}"]`, { opacity: 1, y: 0 }, { opacity: 0, y: -28, duration: MOVE / 2, ease: "power1.in" }, at)
            .fromTo(`[data-step="${i}"]`, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: MOVE / 2, ease: "power1.out" }, at + MOVE / 2);
        });
        tl.set({}, {}, LENGTH);
        scroll.current = tl.scrollTrigger;
        return () => {
          scroll.current = undefined;
          setNow(FINISHED);
        };
      });
    },
    { scope: root },
  );

  /** Scrolls to where a step has arrived. */
  const go = (i: number) => {
    const scene = scroll.current;
    if (scene) window.scrollTo({ top: scene.start + ((i ? STEPS_AT[i] + MOVE : 0) / LENGTH) * (scene.end - scene.start) });
  };

  return (
    <div ref={root} className="relative motion-safe:h-[480svh]">
      <div className="relative top-0 overflow-hidden motion-safe:sticky motion-safe:h-svh">
        <div className="gutter relative mx-auto flex h-full max-w-[104rem] flex-col justify-center gap-20 pt-18 pb-4 sm:gap-36 sm:pt-20 sm:pb-8 lg:grid lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:items-center lg:gap-14 lg:pb-24">
          <div className="grid gap-12 motion-safe:items-start motion-safe:gap-0 lg:motion-safe:items-center">
            {STEPS.map(({ title, text }, i) => (
              <div key={text} data-step={i} className="motion-safe:[grid-area:1/1]">
                <h2 className="font-heading font-medium text-title">{title}</h2>
                <p className="mt-3 max-w-[40ch] text-lede text-foreground/90 sm:mt-5">{text}</p>
              </div>
            ))}
            <div className="mt-2 motion-safe:col-start-1 motion-safe:row-start-2 sm:mt-6">
              <StepNav label="Steps" names={NAMES} now={step} onGo={go} />
            </div>
          </div>

          <div className="relative max-sm:w-[min(100%,calc((100svh-26rem)*1.033))]">
            <div aria-hidden data-perch className="pointer-events-none absolute inset-x-0 bottom-full z-10">
              <div data-hop className="w-fit">
                <Cue mood={STEPS[step].mood} className="size-16 sm:size-28 lg:size-32" />
              </div>
            </div>
            <p className="sr-only">
              The LaunchXd editor: a request in the chat becomes a film, a link to a post changes its look, and a headline picked in the film gets its own box for the next change.
            </p>
            <div className="aspect-video overflow-hidden rounded-xl border max-sm:aspect-[372/360]">
              <div data-camera className="size-full max-sm:w-[200%] max-sm:motion-reduce:-translate-x-1/2">
                <Editor now={now} className="size-full" />
              </div>
            </div>
            <Preview />
          </div>
        </div>
      </div>
    </div>
  );
}

/** How a film is made, then what else is in the studio. */
export function Making() {
  return (
    <section id="making" className="ground-ink relative overflow-x-clip">
      <Scene />
      <div className="gutter pt-20 pb-28 sm:pt-28 sm:pb-36">
        <div className="mx-auto max-w-7xl">
          <GooeyTextReveal mode="scroll">
            <h2 className="max-w-[16ch] font-heading font-medium text-title">
              A whole studio in one window
            </h2>
          </GooeyTextReveal>
          <ul className="mt-12 grid sm:grid-cols-2 sm:gap-x-12 lg:grid-cols-3">
            {ROOMS.map(({ icon: Icon, slug, name, text }) => (
              <li key={slug} className="border-t">
                <Link href={`/features/${slug}`} className="group block h-full rounded-sm py-6 outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <span className="flex items-center gap-2.5 text-lg font-medium">
                    <Icon aria-hidden className="size-5 text-muted-foreground" />
                    {name}
                    <ArrowRight aria-hidden className="ml-auto size-4 text-muted-foreground transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
                  </span>
                  <span className="mt-2 block max-w-[42ch] text-muted-foreground">{text}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/features" className={cn(buttonVariants({ variant: "secondary" }), "mt-8 h-11 px-4 text-base")}>
            See everything it can do
            <ArrowRight aria-hidden data-icon="inline-end" />
          </Link>
        </div>
      </div>
    </section>
  );
}
