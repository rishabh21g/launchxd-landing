"use client";

import Image from "next/image";
import { type CSSProperties, type ReactNode, type Ref, useRef } from "react";
import { still } from "@/lib/films";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/** A place on the stage, which is 100 wide and 62.5 high, in cqw. */
export const box = (left: number, top: number, width?: number, height?: number): CSSProperties => ({
  position: "absolute",
  left: `${left}cqw`,
  top: `${top}cqw`,
  width: width === undefined ? undefined : `${width}cqw`,
  height: height === undefined ? undefined : `${height}cqw`,
});

export const cqw = (n: number) => `${n}cqw`;

/** Cue and the brackets in the ground's own strong colour, so that they also show on flare. */
export const onAnyGround = { "--flare": "var(--primary)", "--ink": "var(--primary-foreground)" } as CSSProperties;

/** Bar heights of a sound, in percent. */
export const wave = (n: number, seed = 0) => Array.from({ length: n }, (_, i) => Math.round(24 + 70 * Math.abs(Math.sin(seed * 2.1 + i * 1.7) * Math.cos(i * 0.55 + seed))));

/** Builds one looping timeline that plays only on screen. Without motion nothing is built, so the markup is the resting frame. */
export function useLoop(build: (tl: gsap.core.Timeline, stage: HTMLElement) => void) {
  const root = useRef<HTMLDivElement>(null);
  const loop = useRef<gsap.core.Timeline>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(MOTION, () => {
        const stage = root.current;
        if (!stage) return;
        const tl = gsap.timeline({ repeat: -1, paused: true, defaults: { duration: 0.6, ease: "power3.out" } });
        build(tl, stage);
        loop.current = tl;
        const seen = new IntersectionObserver((entries) => loop.current?.paused(!entries.at(-1)?.isIntersecting), { threshold: 0.15 });
        seen.observe(stage);
        return () => {
          seen.disconnect();
          loop.current = null;
        };
      });
    },
    { scope: root },
  );

  /** Ends the loop where it is, for good: someone has taken over. */
  const stop = () => {
    loop.current?.pause();
    loop.current = null;
  };
  return { root, stop };
}

/** The stage of a picture. With a label it is a group of real controls; without one it is decoration. */
export function Stage({ ref, label, children, ...events }: { ref: Ref<HTMLDivElement>; label?: string; children: ReactNode; onPointerEnter?: () => void; onFocus?: () => void }) {
  return (
    <div
      ref={ref}
      {...(label ? { role: "group", "aria-label": label } : { "aria-hidden": true })}
      className={cn("@container absolute inset-0 overflow-hidden text-foreground select-none", !label && "pointer-events-none")}
      {...events}
    >
      <div className="absolute inset-x-0 top-1/2 h-[62.5cqw] -translate-y-1/2">{children}</div>
    </div>
  );
}

export function Still({ slug, className, style }: { slug: string; className?: string; style?: CSSProperties }) {
  return <Image src={still(slug)} alt="" fill sizes="(min-width: 1024px) 40vw, 60vw" draggable={false} className={cn("object-cover", className)} style={style} />;
}

export function Wave({ n, seed, className, style }: { n: number; seed?: number; className?: string; style?: CSSProperties }) {
  return (
    <div className={cn("flex items-center gap-[0.5cqw]", className)} style={style}>
      {wave(n, seed).map((h, i) => (
        <span key={i} data-bar style={{ height: `${h}%` }} className="min-w-px flex-1 rounded-full bg-current" />
      ))}
    </div>
  );
}
