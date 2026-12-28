"use client";

import { ArrowRight, AudioLines, Clapperboard, Download, Palette, Sparkles, WandSparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Accent } from "@/components/brand";
import { Cue } from "@/components/cue/cue";
import { DESIGN, Editor } from "@/components/editor/editor";
import { FINISHED, LENGTH, momentAt, same, STEPS_AT, TO_FILM } from "@/components/editor/moment";
import { buttonVariants } from "@/components/ui/button";
import { GooeyTextReveal } from "@/components/ui/gooey-text-reveal";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";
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

type Step = { mood: Mood; perch: number; title: React.ReactNode; text: string };
const STEPS: Step[] = [
  {
    mood: "listening",
    perch: 38,
    title: (
      <>
        Say what you <Accent>want</Accent>
      </>
    ),
    text: "Describe your launch in the chat, the way you would tell a friend.",
  },
  {
    mood: "rolling",
    perch: 58,
    title: (
      <>
        Show it a post you <Accent>like</Accent>
      </>
    ),
    text: "Paste a link from YouTube, X, LinkedIn or Instagram. Its pace and look carry over, never its frames.",
  },
  {
    mood: "showing",
    perch: 82,
    title: (
      <>
        Watch it being <Accent>made</Accent>
      </>
    ),
    text: "The film appears scene by scene, in the same window, while the agents work.",
  },
];

/** How long a move of the camera or of the words takes, in timeline seconds. */
const MOVE = 0.55;

const SMALL = "(width < 40rem)";
const design = (small?: boolean) => (small ? DESIGN.small : DESIGN.wide);

/** Each view is the top left corner to show, in the editor's own pixels, and how far to zoom in: the chat, the film, all of it. */
type View = { x: number; y: number; zoom: number };
const WIDE: View[] = [
  { x: 0, y: 810 - 810 / 1.9, zoom: 1.9 },
  { x: 332, y: 84, zoom: 1.3 },
  { x: 0, y: 0, zoom: 1 },
];
const NARROW: View[] = [
  { x: 0, y: 0, zoom: 1 },
  { x: 372, y: 0, zoom: 1 },
  { x: 372, y: 0, zoom: 1 },
];

/** Three steps over the painting, and the editor doing what they say. */
function Scene() {
  const root = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [now, setNow] = useState(FINISHED);

  // The editor is laid out at one size and scaled to the frame, so its text is drawn sharp at every width.
  useEffect(() => {
    const box = frame.current;
    if (!box) return;
    const fit = new ResizeObserver(() => box.style.setProperty("--fit", String(box.clientWidth / design(window.matchMedia(SMALL).matches).width)));
    fit.observe(box);
    return () => fit.disconnect();
  }, []);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add({ motion: MOTION, small: SMALL }, (context) => {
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

        gsap.fromTo(
          "[data-sky]",
          { yPercent: -8 },
          { yPercent: 8, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } },
        );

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
        return () => setNow(FINISHED);
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative motion-safe:h-[480svh]">
      <div className="relative top-0 overflow-hidden motion-safe:sticky motion-safe:h-svh">
        <div aria-hidden className="absolute inset-0">
          <div data-sky className="absolute inset-x-0 -inset-y-[12%]">
            <Image src="/twilight.webp" alt="" fill sizes="(orientation: portrait) 200vh, 125vw" className="object-cover" />
          </div>
          <div className="absolute inset-0 bg-ink/60" />
          <div className="absolute inset-0 bg-linear-to-b from-ink/40 to-transparent to-60% lg:bg-linear-to-r" />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-ink to-transparent" />
        </div>

        <div className="gutter relative mx-auto flex h-full max-w-[104rem] flex-col justify-center gap-20 pt-18 pb-4 sm:gap-36 sm:pt-20 sm:pb-8 lg:grid lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:items-center lg:gap-14 lg:pb-24">
          <div className="grid gap-12 motion-safe:items-start motion-safe:gap-0 lg:motion-safe:items-center">
            {STEPS.map(({ title, text }, i) => (
              <div key={text} data-step={i} className="motion-safe:[grid-area:1/1]">
                <h2 className="text-title font-medium">{title}</h2>
                <p className="mt-3 max-w-[40ch] text-lede text-foreground/90 sm:mt-5">{text}</p>
              </div>
            ))}
          </div>

          <div className="relative max-sm:w-[min(100%,calc((100svh-21rem)*1.033))]">
            <div aria-hidden data-perch className="pointer-events-none absolute inset-x-0 bottom-full z-10">
              <div data-hop className="w-fit">
                <Cue mood={STEPS[step].mood} className="size-16 sm:size-28 lg:size-32" />
              </div>
            </div>
            <p className="sr-only">
              The LaunchXd editor: a request in the chat becomes a film, a link to a post changes its look, and a headline picked in the film gets its own box for the next change.
            </p>
            <div ref={frame} className="aspect-video overflow-hidden rounded-xl border max-sm:aspect-[372/360]">
              <div data-camera className="size-full max-sm:motion-reduce:-translate-x-full">
                <Editor now={now} className="origin-top-left [transform:scale(var(--fit,0.55))]" />
              </div>
            </div>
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
            <h2 className="max-w-[16ch] text-title font-medium">
              A whole studio in one <Accent>window</Accent>
            </h2>
          </GooeyTextReveal>
          <ul className="mt-12 grid sm:grid-cols-2 sm:gap-x-12 lg:grid-cols-3">
            {ROOMS.map(({ icon: Icon, slug, name, text }) => (
              <li key={slug} className="border-t">
                <Link href={`/features/${slug}`} className="group block h-full rounded-sm py-6 outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <span className="flex items-center gap-2.5 text-lg font-medium">
                    <Icon aria-hidden className="size-5 text-flare" />
                    {name}
                    <ArrowRight aria-hidden className="ml-auto size-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-flare motion-reduce:transition-none" />
                  </span>
                  <span className="mt-2 block max-w-[42ch] text-muted-foreground">{text}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/features" className={cn(buttonVariants({ variant: "outline" }), "mt-8 h-11 px-4 text-base")}>
            See everything it can do
            <ArrowRight aria-hidden data-icon="inline-end" />
          </Link>
        </div>
      </div>
    </section>
  );
}
