"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Demo } from "@/components/features/demo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { pages } from "./demos/coming";
import { Playing } from "./playing";

/** A feature's demo in its 16:10 frame. It is made once the frame is close to the screen. A picture, unless it is `playable`. */
export function Frame({ slug, playing, playable = false, className }: { slug: string; playing: boolean; playable?: boolean; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (!box.current) return;
    const watch = new IntersectionObserver((entries) => entries.some((entry) => entry.isIntersecting) && setNear(true), { rootMargin: "40% 0px" });
    watch.observe(box.current);
    return () => watch.disconnect();
  }, []);
  return (
    <div ref={box} aria-hidden={!playable} inert={!playable} className={cn("relative aspect-[16/10] overflow-hidden rounded-xl border bg-card", className)}>
      <Playing value={playing}>{near && <Demo slug={slug} />}</Playing>
    </div>
  );
}

/** The demo on its feature's own page: it plays by itself, so it can be paused. */
export function PlayedFrame({ slug }: { slug: string }) {
  const [playing, setPlaying] = useState(true);
  return (
    <div>
      <Frame slug={slug} playing={playing} playable />
      {!(slug in pages) && (
        <Button variant="ghost" size="sm" className="mt-2 pointer-coarse:h-11 motion-reduce:hidden" onClick={() => setPlaying((on) => !on)}>
          {playing ? <Pause /> : <Play />}
          {playing ? "Pause" : "Play"}
        </Button>
      )}
    </div>
  );
}
