"use client";

import { useRef, useState } from "react";
import { FeatureLink } from "@/components/features/feature-link";
import { Frame, SwapFrame } from "@/components/features/frame";
import type { Feature } from "@/lib/features";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";
import { cn } from "@/lib/utils";

/** Very large names, and a picture that rides beside the pointer (or the keyboard's focus). On touch it is under each name. */
export function GroupEdit({ features }: { features: Feature[] }) {
  const root = useRef<HTMLDivElement>(null);
  const rider = useRef<HTMLDivElement>(null);
  const [now, setNow] = useState(features[0].slug);

  useGSAP(
    () => {
      gsap.matchMedia().add("(min-width: 1024px) and (pointer: fine)", () => {
        const list = root.current;
        const ride = rider.current;
        if (!list || !ride) return;
        const duration = window.matchMedia(MOTION).matches ? 0.7 : 0;
        const go = (clientY: number, x = 0) => {
          const y = clientY - list.getBoundingClientRect().top - ride.offsetHeight / 2;
          gsap.to(ride, { x, y: gsap.utils.clamp(0, list.offsetHeight - ride.offsetHeight, y), duration, ease: "power3.out", overwrite: "auto" });
        };
        const point = (e: PointerEvent) => go(e.clientY, duration && (e.clientX / window.innerWidth - 1) * 40);
        const focus = (e: FocusEvent) => {
          const link = e.target as HTMLElement;
          if (!link.matches(":focus-visible")) return;
          const row = link.getBoundingClientRect();
          go(row.top + row.height / 2);
        };
        list.addEventListener("pointermove", point);
        list.addEventListener("focusin", focus);
        return () => {
          list.removeEventListener("pointermove", point);
          list.removeEventListener("focusin", focus);
        };
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="relative">
      <ul className="grid gap-16 lg:pointer-fine:gap-0">
        {features.map((feature) => (
          <li
            key={feature.slug}
            data-rise
            onPointerEnter={() => setNow(feature.slug)}
            onFocus={() => setNow(feature.slug)}
            className="relative lg:pointer-fine:border-t lg:pointer-fine:py-9"
          >
            <h3
              className={cn(
                "font-heading font-medium text-title transition-colors lg:pointer-fine:max-w-[60%]",
                now !== feature.slug && "lg:pointer-fine:text-muted-foreground",
              )}
            >
              <FeatureLink feature={feature} />
            </h3>
            <p className="mt-3 max-w-[44ch] text-lede text-muted-foreground">{feature.line}</p>
            <Frame slug={feature.slug} className="mt-6 lg:pointer-fine:hidden" />
          </li>
        ))}
      </ul>
      <div ref={rider} className="pointer-events-none absolute top-0 right-0 z-20 hidden w-[36%] lg:pointer-fine:block">
        <SwapFrame slug={now} />
      </div>
    </div>
  );
}
