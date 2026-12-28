"use client";

import { useRef, useState } from "react";
import { GROUPS } from "@/lib/features";
import { Flip, gsap, MOTION, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/** The groups, at the bottom of the window while the list is on screen. The flare mark flips to the one being read. */
export function GroupIndex() {
  const root = useRef<HTMLElement>(null);
  const before = useRef<Flip.FlipState | null>(null);
  const [now, setNow] = useState<string>(GROUPS[0].id);

  useGSAP(() => {
    GROUPS.forEach(({ id }) => {
      ScrollTrigger.create({
        trigger: `#${id}`,
        start: "top center",
        end: "bottom center",
        onToggle: (self) => {
          if (!self.isActive) return;
          before.current = Flip.getState(gsap.utils.toArray("[data-mark]", root.current));
          setNow(id);
        },
      });
    });
  });

  useGSAP(
    () => {
      const state = before.current;
      before.current = null;
      if (state && window.matchMedia(MOTION).matches) Flip.from(state, { targets: "[data-mark]", duration: 0.45, ease: "power3.out" });
    },
    { dependencies: [now], scope: root },
  );

  return (
    <nav ref={root} aria-label="Groups of features" className="sticky bottom-5 z-30 hidden h-0 items-end justify-center lg:flex">
      <ul className="ground-ink flex shrink-0 rounded-full border p-1.5">
        {GROUPS.map(({ id, name }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={now === id ? "true" : undefined}
              className={cn(
                "relative block rounded-full px-5 py-2 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                now === id ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {now === id && <span data-mark data-flip-id="mark" className="absolute inset-0 rounded-full bg-fill-strong" />}
              <span className="relative">{name}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
