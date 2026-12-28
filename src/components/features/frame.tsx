"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { Demo } from "@/components/features/demo";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

const BOX = "ground-ink relative aspect-[16/10] overflow-hidden rounded-lg";
const FILL = "absolute inset-0 overflow-hidden bg-card";

/** True once the box is close to the screen. A box that is not displayed never is, so its demo never runs. */
function useNear(box: RefObject<HTMLElement | null>) {
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (!box.current) return;
    const watch = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setNear(true);
        watch.disconnect();
      },
      { rootMargin: "40% 0px" },
    );
    watch.observe(box.current);
    return () => watch.disconnect();
  }, [box]);
  return near;
}

/** A feature's demo in its 16:10 frame. Always on ink, whatever the section's ground. A picture, unless it is `playable`. */
export function Frame({ slug, playable = false, className }: { slug: string; playable?: boolean; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const near = useNear(box);
  return (
    <div ref={box} aria-hidden={!playable} inert={!playable} className={cn(BOX, className)}>
      <div className={FILL}>{near && <Demo slug={slug} />}</div>
    </div>
  );
}

/** A frame whose demo changes with `slug`: the new one is wiped in over the old. */
export function SwapFrame({ slug, className }: { slug: string; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const near = useNear(box);
  const [shown, setShown] = useState([slug]);
  if (shown[shown.length - 1] !== slug) setShown([shown[shown.length - 1], slug]);

  useGSAP(
    () => {
      const top = box.current?.lastElementChild;
      if (!top || shown.length < 2 || !window.matchMedia(MOTION).matches) return;
      gsap.fromTo(top, { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.55, ease: "power3.inOut", clearProps: "clipPath" });
    },
    { dependencies: [slug], scope: box, revertOnUpdate: true },
  );

  return (
    <div ref={box} aria-hidden inert className={cn(BOX, className)}>
      {shown.map((one) => (
        <div key={one} className={FILL}>
          {near && <Demo slug={one} />}
        </div>
      ))}
    </div>
  );
}
