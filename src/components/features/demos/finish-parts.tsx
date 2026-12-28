"use client";

import Image from "next/image";
import { type CSSProperties, type ReactNode, useContext, useRef } from "react";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";
import { Playing } from "../playing";

/** Adds a demo's moves to its loop. Defined outside the component, so it never changes. */
export type Build = (tl: gsap.core.Timeline, root: HTMLElement) => void;

/**
 * Fills the parent and loops `build` while on screen. Children are placed on a 100 by 62.5 cqw frame in its middle.
 * The markup is the resting frame: it is what shows with reduced motion.
 */
export function Stage({ build, playable, children }: { build: Build; playable?: boolean; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const playing = useContext(Playing);
  useGSAP(
    () => {
      const el = root.current;
      if (!el || !playing) return;
      gsap.matchMedia(el).add(MOTION, () => {
        const tl = gsap.timeline({ repeat: -1, paused: true });
        build(tl, el);
        const seen = new IntersectionObserver((entries) => {
          if (entries.at(-1)?.isIntersecting) tl.play();
          else tl.pause();
        });
        seen.observe(el);
        return () => seen.disconnect();
      });
    },
    { dependencies: [playing], scope: root, revertOnUpdate: true },
  );
  return (
    <div ref={root} aria-hidden={playable ? undefined : true} className={cn("@container absolute inset-0 overflow-hidden text-foreground", !playable && "pointer-events-none select-none")}>
      {playable ? children : <div className="absolute inset-x-0 top-1/2 -mt-[31.25cqw] h-[62.5cqw]">{children}</div>}
    </div>
  );
}

/** A box on the frame, by its centre and size in cqw. */
export const at = (x: number, y: number, width: number, height = width): CSSProperties => ({
  left: `${x - width / 2}cqw`,
  top: `${y - height / 2}cqw`,
  width: `${width}cqw`,
  height: `${height}cqw`,
});

export const cqw = (n: number) => `${n}cqw`;

/** A picture that covers its parent. */
export function Still({ src, className }: { src: string; className?: string }) {
  return <Image src={src} alt="" fill sizes="(min-width: 1024px) 50vw, 90vw" className={cn("object-cover", className)} />;
}

/** A short row of level bars. */
export function Bars({ levels, className }: { levels: readonly number[]; className?: string }) {
  return (
    <span className={cn("flex h-full items-center justify-between", className)}>
      {levels.map((level, i) => (
        <span key={i} className="w-[0.8cqw] rounded-full bg-current" style={{ height: `${level}%` }} />
      ))}
    </span>
  );
}
