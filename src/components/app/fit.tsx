"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/** The same line as `max-sm`. */
export const PHONE = "(width < 40rem)";

type Size = { width: number; height: number; scale: number };

/** Lays the app out at a width it is made for and scales that to this box, so its words are drawn sharp at every width.
    `small` is that width on a phone or in a card: what is inside answers to it with container queries. With a `design` the width is that one, for a camera that has to know where things are. A picture: nothing in it can be used. */
export function Fit({ small = 400, design, className, children }: { small?: number; design?: { small: number; wide: number }; className?: string; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<Size | null>(null);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const watch = new ResizeObserver(() => {
      const { clientWidth, clientHeight } = el;
      if (!clientWidth) return;
      const width = design ? design[window.matchMedia(PHONE).matches ? "small" : "wide"] : clientWidth < 520 ? small : clientWidth < 900 ? 1024 : 1280;
      const scale = clientWidth / width;
      setSize({ width, height: clientHeight / scale, scale });
    });
    watch.observe(el);
    return () => watch.disconnect();
  }, [small, design]);

  return (
    <div ref={box} aria-hidden inert className={cn("relative overflow-hidden bg-background select-none", className)}>
      <div
        className={cn("@container absolute top-0 left-0 origin-top-left text-left transition-opacity duration-(--motion-arrive)", !size && "opacity-0")}
        style={size ? { width: size.width, height: size.height, transform: `scale(${size.scale})` } : { width: "100%", height: "100%" }}
      >
        {children}
      </div>
    </div>
  );
}
