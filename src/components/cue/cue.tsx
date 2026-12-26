"use client";

import { useRef } from "react";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";
import type { Mood } from "@/lib/site";
import { cn } from "@/lib/utils";

type Pose = {
  /** degrees the body leans */
  lean: number;
  /** how open each eye is, 0 to 1.3 */
  left: number;
  right: number;
  /** where the eyes look */
  x: number;
  y: number;
  /** how far the brackets are from rest: below 0 is a tighter grip */
  grip: number;
};

const POSES: Record<Mood, Pose> = {
  asleep: { lean: 10, left: 0.12, right: 0.12, x: 0, y: 5, grip: -3 },
  rolling: { lean: -8, left: 1, right: 1, x: 5, y: 0, grip: 5 },
  listening: { lean: -14, left: 1.1, right: 1.1, x: -2, y: -4, grip: 2 },
  cutting: { lean: 0, left: 0.38, right: 0.38, x: 3, y: 1, grip: -7 },
  fixing: { lean: 4, left: 1, right: 1, x: 0, y: 0, grip: 0 },
  showing: { lean: 0, left: 1.3, right: 1.3, x: 2, y: 0, grip: 6 },
  crew: { lean: 6, left: 1, right: 0.12, x: 1, y: 0, grip: 2 },
  curious: { lean: 14, left: 0.7, right: 1.35, x: 2, y: -3, grip: 1 },
  ready: { lean: -4, left: 1.1, right: 1.1, x: 1, y: -1, grip: 4 },
};

const CORNERS = [
  { d: "M8 30V14a6 6 0 0 1 6-6h16", x: -1, y: -1 },
  { d: "M90 8h16a6 6 0 0 1 6 6v16", x: 1, y: -1 },
  { d: "M112 90v16a6 6 0 0 1-6 6H90", x: 1, y: 1 },
  { d: "M30 112H14a6 6 0 0 1-6-6V90", x: -1, y: 1 },
];

/**
 * Cue, the character: the play wedge of the LaunchXd mark with eyes, and the mark's brackets for hands.
 * Size it with a class. The brackets take the text colour. In the "fixing" mood its eyes follow the pointer.
 */
export function Cue({ mood, brackets = true, body = "flare", className }: { mood: Mood; brackets?: boolean; body?: "flare" | "ink"; className?: string }) {
  const root = useRef<SVGSVGElement>(null);

  // the pose: each mood moves on from the last
  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const pose = POSES[mood];
      const still = !window.matchMedia(MOTION).matches;
      const to = { duration: still ? 0 : 0.6, ease: "back.out(2)", overwrite: "auto" as const };

      gsap.to(q("[data-body]"), { rotation: pose.lean, svgOrigin: "56 60", ...to });
      gsap.to(q("[data-look]"), { x: pose.x, y: pose.y, ...to });
      gsap.to(q("[data-eye=left]"), { scaleY: pose.left, transformOrigin: "50% 50%", ...to });
      gsap.to(q("[data-eye=right]"), { scaleY: pose.right, transformOrigin: "50% 50%", ...to });
      if (brackets) gsap.to(q("[data-corner]"), { x: (i) => CORNERS[i].x * pose.grip, y: (i) => CORNERS[i].y * pose.grip, ...to });
    },
    { dependencies: [mood, brackets], scope: root },
  );

  // what keeps moving: blinking, breathing, hopping, looking. Cleared when the mood changes.
  useGSAP(
    (_, contextSafe) => {
      const svg = root.current;
      if (!svg || !contextSafe || !window.matchMedia(MOTION).matches) return;
      const q = gsap.utils.selector(svg);
      const loops: gsap.core.Animation[] = [];
      const life = q("[data-life]");
      const lids = q("[data-lids]");
      if (mood === "asleep") {
        loops.push(gsap.fromTo(life, { scaleX: 1, scaleY: 1 }, { scaleX: 1.03, scaleY: 0.95, svgOrigin: "56 96", duration: 1.9, ease: "sine.inOut", repeat: -1, yoyo: true }));
      } else {
        loops.push(gsap.timeline({ repeat: -1, repeatDelay: 2.8, delay: 1.6 }).to(lids, { scaleY: 0.08, transformOrigin: "50% 50%", duration: 0.07 }).to(lids, { scaleY: 1, duration: 0.12 }));
      }
      if (mood === "ready") {
        const hop = gsap
          .timeline({ repeat: -1, repeatDelay: 2.2 })
          .to(life, { scaleY: 0.88, scaleX: 1.06, svgOrigin: "56 96", duration: 0.14 })
          .to(life, { y: -13, scaleY: 1.05, scaleX: 0.97, duration: 0.24, ease: "power2.out" })
          .to(life, { y: 0, scaleY: 0.92, scaleX: 1.04, duration: 0.2, ease: "power2.in" })
          .to(life, { scaleY: 1, scaleX: 1, duration: 0.35, ease: "back.out(3)" });
        loops.push(hop);
      }
      // the loops rest while Cue is off screen
      const seen = new IntersectionObserver(([entry]) => loops.forEach((loop) => loop.paused(!entry.isIntersecting)));
      seen.observe(svg);
      if (mood !== "fixing") return () => seen.disconnect();
      const follow = contextSafe((e: PointerEvent) => {
        const box = svg.getBoundingClientRect();
        const angle = Math.atan2(e.clientY - box.top - box.height / 2, e.clientX - box.left - box.width / 2);
        gsap.to(q("[data-look]"), { x: Math.cos(angle) * 7, y: Math.sin(angle) * 7, duration: 0.25, overwrite: "auto" });
      });
      window.addEventListener("pointermove", follow);
      return () => {
        seen.disconnect();
        window.removeEventListener("pointermove", follow);
      };
    },
    { dependencies: [mood], scope: root, revertOnUpdate: true },
  );

  const fill = body === "ink" ? "var(--ink)" : "var(--flare)";
  const eye = body === "ink" ? "var(--paper)" : "var(--ink)";
  return (
    <svg ref={root} viewBox="0 0 120 120" aria-hidden className={cn("size-24 overflow-visible", className)}>
      {brackets && (
        <g fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round">
          {CORNERS.map((corner) => (
            <path key={corner.d} data-corner d={corner.d} />
          ))}
        </g>
      )}
      <g data-life>
        <g data-body>
          <path d="M40 37 85 60 40 83Z" fill={fill} stroke={fill} strokeWidth="24" strokeLinejoin="round" />
          <g data-look>
            <g data-lids fill={eye}>
              <ellipse data-eye="left" cx="46" cy="58" rx="4.5" ry="8.5" />
              <ellipse data-eye="right" cx="64" cy="58" rx="4.5" ry="8.5" />
            </g>
          </g>
        </g>
      </g>
    </svg>
  );
}
