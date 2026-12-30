"use client";

import { useRef, useState } from "react";
import { PHONE } from "@/components/app/fit";
import { Art } from "@/components/app/parts";
import { AppWindow, type View } from "@/components/app/window";
import { VideoEditor } from "@/components/editor/video-editor";
import { FeatureTile, Tile } from "@/components/features/tile";
import { Preview } from "@/components/preview";
import { StepNav } from "@/components/sections/step-nav";
import { GooeyTextReveal } from "@/components/ui/gooey-text-reveal";
import { COMING, FEATURES } from "@/lib/features";
import { gsap, MOTION, type ScrollTrigger, useGSAP } from "@/lib/gsap";
import { RELEASED } from "@/lib/release";

/** A page of the app for each step, where the camera leans in on it, and what goes on from there to the next. */
type Step = { view: View; look: string; title: string; text: string; icon: string; carry: string };
const STEPS: Step[] = [
  { view: "creators", look: "20% 36%", title: "Find a creator", text: "People worth following in your field, found on public pages.", icon: "creators", carry: "Small Rooms" },
  { view: "pattern", look: "20% 66%", title: "See why a post works", text: "Its hook, its beats and its pace. Never its words or pictures.", icon: "patterns", carry: "One question, one take" },
  { view: "ideas", look: "18% 28%", title: "Turn it into your idea", text: "The same shape, about your own product, with an opening line.", icon: "ideas", carry: "The tab you never closed" },
  { view: "calendar", look: "36% 26%", title: "Plan it in the calendar", text: "LaunchXd prepares the post. Post it yourself, or schedule it with Postiz.", icon: "calendar", carry: "The 3rd, 09:00" },
  { view: "home", look: "50% 50%", title: "Then make the film", text: "The idea becomes the brief, and you change what you like.", icon: "home", carry: "Your next film" },
];
const NAMES = STEPS.map(({ title }) => title);

/** In timeline seconds: how long a step holds, and how long the next takes to come in. */
const HOLD = 1.6;
const MOVE = 0.55;
const startOf = (i: number) => i * HOLD;
const LENGTH = STEPS.length * HOLD;

const REST = ["clips-from-long-videos", "what-to-post", "carousels", "schedule-posts", "your-voice", "workspaces", "library-and-sounds"].flatMap((slug) => [...FEATURES, ...COMING].filter((feature) => feature.slug === slug));

/** One thing followed through the app: each page comes up over the last, the camera leans in, and what was found there is carried on. */
function Flow() {
  const root = useRef<HTMLDivElement>(null);
  const scroll = useRef<ScrollTrigger>(undefined);
  const [now, setNow] = useState(0);

  useGSAP(
    () => {
      gsap.matchMedia().add({ motion: MOTION, small: PHONE }, (context) => {
        if (!context.conditions?.motion) return;
        const zoom = context.conditions.small ? 1.12 : 1.4;
        const tl = gsap.timeline({
          defaults: { duration: MOVE, ease: "power2.inOut", immediateRender: false },
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 0.5 },
          onUpdate: () => setNow(STEPS.findLastIndex((_, i) => i === 0 || tl.time() >= startOf(i) + MOVE / 2)),
        });
        gsap.set("[data-page]:not(:first-child)", { clipPath: "inset(100% 0% 0% 0%)" });
        gsap.set("[data-step]:not(:first-child)", { opacity: 0 });
        gsap.set("[data-carry]:not(:first-child)", { yPercent: 100 });
        STEPS.forEach((_, i) => {
          const at = startOf(i);
          if (i) {
            tl.fromTo(`[data-page="${i}"]`, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)" }, at)
              .fromTo(`[data-lens="${i}"]`, { yPercent: 12 }, { yPercent: 0 }, at)
              .fromTo(`[data-step="${i - 1}"]`, { opacity: 1, y: 0 }, { opacity: 0, y: -28, duration: MOVE / 2, ease: "power1.in" }, at)
              .fromTo(`[data-step="${i}"]`, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: MOVE / 2, ease: "power1.out" }, at + MOVE / 2)
              .fromTo(`[data-carry="${i - 1}"]`, { yPercent: 0 }, { yPercent: -100 }, at)
              .fromTo(`[data-carry="${i}"]`, { yPercent: 100 }, { yPercent: 0 }, at);
          }
          if (i < STEPS.length - 1) tl.fromTo(`[data-lens="${i}"]`, { scale: 1 }, { scale: zoom, duration: HOLD - MOVE - 0.2 }, at + MOVE);
        });
        tl.set({}, {}, LENGTH);
        scroll.current = tl.scrollTrigger;
        return () => {
          scroll.current = undefined;
        };
      });
    },
    { scope: root },
  );

  /** Scrolls to where a step has arrived. */
  const go = (i: number) => {
    const scene = scroll.current;
    if (scene) window.scrollTo({ top: scene.start + ((i ? startOf(i) + MOVE : 0) / LENGTH) * (scene.end - scene.start) });
  };

  return (
    <div ref={root} className="relative motion-safe:h-[420svh]">
      <div className="top-0 overflow-hidden motion-safe:sticky motion-safe:h-svh">
        <div className="gutter relative mx-auto flex h-full max-w-[104rem] flex-col justify-center gap-8 pt-18 pb-4 sm:gap-10 sm:pt-20 sm:pb-8 lg:grid lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:items-center lg:gap-14 lg:pb-24">
          <div>
            <h2 className="font-heading font-medium text-title">{RELEASED ? "Know what to make next" : "Coming next"}</h2>
            {!RELEASED && <p className="mt-3 max-w-[40ch] text-muted-foreground motion-safe:max-sm:hidden">These parts are being finished for LaunchXd Pro, an app of its own. You cannot use them yet.</p>}
            <div className="mt-5 grid gap-8 motion-safe:items-start motion-safe:gap-0 sm:mt-12">
              {STEPS.map(({ title, text }, i) => (
                <div key={title} data-step={i} className="motion-safe:[grid-area:1/1]">
                  <h3 className="font-heading font-medium text-2xl leading-tight tracking-[-0.015em] sm:text-4xl">{title}</h3>
                  <p className="mt-2 max-w-[40ch] text-foreground/90 sm:mt-4 sm:text-lede">{text}</p>
                </div>
              ))}
            </div>
            <div className="mt-2 sm:mt-6">
              <StepNav label="From a creator to a film" names={NAMES} now={now} onGo={go} />
            </div>
          </div>

          <div className="relative motion-safe:max-sm:w-[min(100%,calc(100svh-26rem))]">
            <div className="grid gap-6 motion-safe:relative motion-safe:aspect-video motion-safe:overflow-hidden motion-safe:rounded-xl motion-safe:border motion-safe:max-sm:aspect-square">
              {STEPS.map(({ view, look }, i) => (
                <div
                  key={view}
                  data-page={i}
                  className="overflow-hidden bg-background motion-safe:absolute motion-safe:inset-0 motion-reduce:aspect-video motion-reduce:rounded-xl motion-reduce:border motion-reduce:max-sm:aspect-square"
                >
                  <div data-lens={i} className="size-full" style={{ transformOrigin: look }}>
                    <AppWindow view={view} className="size-full" />
                  </div>
                </div>
              ))}
            </div>
            <div aria-hidden className="absolute right-0 -top-14 z-10 grid h-11 overflow-hidden rounded-xl border bg-popover max-lg:hidden motion-reduce:hidden">
              {STEPS.map(({ icon, carry }, i) => (
                <span key={carry} data-carry={i} className="flex items-center gap-2.5 px-4 text-sm font-medium whitespace-nowrap [grid-area:1/1]">
                  <Art name={icon} /> {carry}
                </span>
              ))}
            </div>
            <Preview />
          </div>
        </div>
      </div>
    </div>
  );
}

/** From somebody else's post to a film of your own, told by the scroll. Then the other parts of Pro. */
export function Tour() {
  return (
    <section id="next" className="ground-ink relative">
      <Flow />
      <div className="gutter pt-20 pb-28 sm:pt-28 sm:pb-36">
        <div className="mx-auto max-w-7xl">
          <GooeyTextReveal mode="scroll">
            <h2 className="font-heading font-medium text-title">{RELEASED ? "And around it" : "Also on its way"}</h2>
          </GooeyTextReveal>
          <ul className="mt-12 grid gap-x-12 gap-y-16 lg:grid-cols-2">
            {REST.map((feature) => (
              <FeatureTile key={feature.slug} feature={feature} />
            ))}
            <Tile
              picture={<VideoEditor className="aspect-[16/10] rounded-lg border" />}
              name="The editor, drawn again"
              line="Calmer, with one row for each thing you set by hand."
            />
          </ul>
        </div>
      </div>
    </section>
  );
}
