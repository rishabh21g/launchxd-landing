"use client";

import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import { SCENES } from "@/lib/site";
import { useScene } from "@/lib/use-scene";
import { cn } from "@/lib/utils";

const RUNTIME = 60; // the page plays as a one-minute film

/** The page's navigation: a timeline whose clips are its sections, as long as they take to scroll. */
export function TimelineNav() {
  const [lengths, setLengths] = useState<number[]>(() => SCENES.map(() => 1 / SCENES.length));
  const now = useScene();
  const head = useRef<HTMLSpanElement>(null);
  const time = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let starts: number[] = [];
    const measure = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      starts = SCENES.map(({ id }, i) => {
        const top = document.getElementById(id)?.getBoundingClientRect().top ?? 0;
        return i ? Math.min(1, (top + window.scrollY) / max) : 0;
      });
      setLengths(starts.map((s, i) => (starts[i + 1] ?? 1) - s));
    };
    const draw = (at: number) => {
      if (head.current) head.current.style.left = `${at * 100}%`;
      if (time.current) time.current.textContent = `0:${String(Math.min(59, Math.floor(at * RUNTIME))).padStart(2, "0")}`;
    };
    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onRefresh: (self) => {
        measure();
        draw(self.progress);
      },
      onUpdate: (self) => draw(self.progress),
    });
    return () => trigger.kill();
  }, []);

  return (
    <nav aria-label="Sections" className="fixed inset-x-3 bottom-3 z-40 mx-auto hidden max-w-5xl items-center gap-3 rounded-xl border bg-ink p-2 lg:flex">
      <span className="shrink-0 pl-2 text-xs">
        <span ref={time} aria-hidden className="font-mono tabular-nums">
          0:00
        </span>
      </span>
      <div className="relative flex-1">
        <ol className="flex h-8">
          {SCENES.map((scene, i) => (
            <li key={scene.id} style={{ flexGrow: Math.max(lengths[i], 0.001) }} className="@container min-w-0 basis-0 px-px">
              <a
                href={`#${scene.id}`}
                aria-current={now === i ? "true" : undefined}
                className={cn(
                  "flex h-full items-center overflow-hidden rounded-sm bg-secondary text-xs text-muted-foreground transition-colors outline-none hover:bg-border hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring",
                  now === i && "bg-border text-foreground",
                )}
              >
                <span className="truncate px-2 @max-[3.75rem]:sr-only">{scene.label}</span>
              </a>
            </li>
          ))}
        </ol>
        <span ref={head} aria-hidden className="pointer-events-none absolute -inset-y-1 left-0 w-0.5 -translate-x-1/2 rounded-full bg-flare" />
      </div>
    </nav>
  );
}
