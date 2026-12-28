"use client";

import { type FocusEvent, useRef, useState } from "react";
import { Accent } from "@/components/brand";
import { Cue } from "@/components/cue/cue";
import { GooeyTextReveal } from "@/components/ui/gooey-text-reveal";
import { gsap, MOTION, type ScrollTrigger, useGSAP } from "@/lib/gsap";
import { type Mood, SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

const CREDITS: { job: string; name: string; skill: string; mood: Mood }[] = [
  { job: "Directed and animated by", name: "Director", skill: "launchxd", mood: "rolling" },
  { job: "After a post you love, studied by", name: "Inspire", skill: "launchxd-inspire", mood: "curious" },
  { job: "Effects and kinetic type by", name: "Studio", skill: "launchxd-studio", mood: "showing" },
  { job: "Interviews cut by", name: "Talking head", skill: "launchxd-talking-head", mood: "cutting" },
  { job: "Graded by", name: "Colour", skill: "launchxd-color", mood: "curious" },
  { job: "Sound and mix by", name: "Sound", skill: "launchxd-sound", mood: "listening" },
  { job: "Covers designed by", name: "Thumbnail", skill: "launchxd-thumbnail", mood: "showing" },
  { job: "Music, fonts and photos found by", name: "Scout", skill: "launchxd-assets", mood: "fixing" },
];
const LAST = CREDITS.length; // "You", after the eight
const LEAD = 0.25; // how long the first credit holds, in credits
const TAIL = 0.6; // and the last

// Kept out of the component: the reveal splits its text again whenever it is given a new element.
const HEADING = (
  <h2 className="text-title font-medium">
    Eight agents in the <Accent>credits</Accent>
  </h2>
);

/** The eight agents, as the end credits of a film. Cue takes on the job of whoever is at the centre. */
export function Agents() {
  const root = useRef<HTMLElement>(null);
  const list = useRef<HTMLDListElement>(null);
  const cue = useRef<HTMLDivElement>(null);
  const roll = useRef<ScrollTrigger>(undefined);
  const [now, setNow] = useState(0);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        const credits = gsap.utils.toArray<HTMLElement>("[data-credit]", root.current);
        const at = { credit: 0 };
        let centres: number[] = [];
        let current = 0;

        const measure = () => {
          centres = credits.map((credit) => credit.offsetTop + credit.offsetHeight / 2);
        };
        const draw = () => {
          const before = Math.floor(at.credit);
          const after = Math.min(before + 1, LAST);
          gsap.set(list.current, { y: -gsap.utils.interpolate(centres[before], centres[after], at.credit - before) });
          credits.forEach((credit, i) => {
            const near = Math.max(0, 1 - Math.abs(i - at.credit));
            gsap.set(credit, { opacity: 0.3 + 0.7 * near, scale: 0.8 + 0.2 * near });
          });
          const next = Math.round(at.credit);
          if (next === current) return;
          current = next;
          setNow(next);
          gsap.fromTo(cue.current, { scale: 0.86, rotation: next % 2 ? 8 : -8 }, { scale: 1, rotation: 0, duration: 0.6, ease: "back.out(4)", overwrite: true });
        };

        measure();
        draw();
        const film = gsap
          .timeline({
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.4,
              onRefresh: () => {
                measure();
                draw();
              },
            },
          })
          .to(at, { credit: LAST, duration: LAST, ease: "none", onUpdate: draw }, LEAD)
          .to({}, { duration: TAIL });
        roll.current = film.scrollTrigger;

        return () => {
          roll.current = undefined;
          gsap.killTweensOf(cue.current);
          gsap.set([list.current, cue.current, ...credits], { clearProps: "all" });
        };
      });
    },
    { scope: root },
  );

  /** Rolls the credits to the one the keyboard is on. A pointer's focus is left alone, so its click still lands. */
  const rollTo = (e: FocusEvent<HTMLAnchorElement>, i: number) => {
    if (!e.currentTarget.matches(":focus-visible")) return;
    requestAnimationFrame(() => {
      const film = roll.current;
      if (!film) return;
      window.scrollTo({ top: film.start + ((LEAD + i) / (LEAD + LAST + TAIL)) * (film.end - film.start), behavior: "instant" });
    });
  };

  const job = "text-muted-foreground sm:text-lg";
  const name = "text-[clamp(2.25rem,6vw,6rem)] leading-none font-medium tracking-[-0.035em]";
  return (
    <section id="agents" ref={root} className="ground-ink motion-safe:h-[320svh]">
      <div className="gutter motion-safe:sticky motion-safe:top-0 motion-safe:h-svh motion-safe:overflow-clip motion-reduce:py-28">
        <div className="mx-auto grid h-full max-w-7xl grid-cols-1 grid-rows-[auto_minmax(0,1fr)] gap-x-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
          <div className="motion-safe:pt-24">
            <GooeyTextReveal mode="scroll">{HEADING}</GooeyTextReveal>
            <p className="mt-4 max-w-[46ch] text-lede text-muted-foreground lg:mt-6">
              They work together on a film. You can also call one by name in the chat, in Claude Code, Codex or Cursor.
            </p>
          </div>

          <div ref={cue} className="pointer-events-none z-10 col-start-1 row-start-2 self-center justify-self-end lg:self-end lg:justify-self-start lg:pb-24 lg:pl-4">
            <Cue mood={CREDITS[now]?.mood ?? "ready"} className="size-24 sm:size-44 lg:size-[min(18rem,26svh)]" />
          </div>

          <div className="relative col-start-1 row-start-2 motion-safe:overflow-clip motion-safe:[mask-image:linear-gradient(to_bottom,transparent,black_24%,black_76%,transparent)] motion-reduce:mt-16 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:motion-reduce:mt-0">
            <dl ref={list} className="grid gap-10 pr-28 will-change-transform motion-safe:absolute motion-safe:inset-x-0 motion-safe:top-1/2 sm:gap-14 sm:pr-48 lg:gap-16 lg:pr-0">
              {CREDITS.map((credit, i) => (
                <div key={credit.skill} data-credit className="origin-left">
                  <dt className={job}>{credit.job}</dt>
                  <dd className="mt-1">
                    <a
                      href={`${SITE.repo}/tree/main/skills/${credit.skill}`}
                      onFocus={(e) => rollTo(e, i)}
                      className="group inline-block rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-8 focus-visible:ring-offset-background"
                    >
                      <span className={cn(name, "block transition-colors group-hover:text-flare")}>{credit.name}</span>
                      <code className="mt-3 block font-mono text-sm text-muted-foreground">/{credit.skill}</code>
                    </a>
                  </dd>
                </div>
              ))}
              <div data-credit className="origin-left">
                <dt className={job}>Final cut by</dt>
                <dd className="text-[clamp(5rem,13vw,12rem)] leading-[0.9] tracking-[-0.035em]">
                  <Accent>You</Accent>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
