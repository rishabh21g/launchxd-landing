"use client";

import { useState } from "react";
import { Heading } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const TAKE = [
  { say: "So, um,", seconds: 1.6, filler: true },
  { say: "we built this in a weekend,", seconds: 2.4 },
  { say: "and, uh, you know,", seconds: 2.2, filler: true },
  { say: "nobody noticed.", seconds: 1.5 },
  { say: "Like, at all. Sorry, let me start again.", seconds: 3.6, filler: true },
  { say: "Then we made a film about it.", seconds: 2.5 },
];
const FILLERS = TAKE.flatMap(({ filler }, i) => (filler ? [i] : []));
const total = (cut: number[]) => TAKE.reduce((sum, { seconds }, i) => (cut.includes(i) ? sum : sum + seconds), 0);
const WHOLE = total([]);
const bars = (piece: number, n: number) => Array.from({ length: n }, (_, i) => Math.round(20 + 66 * Math.abs(Math.sin(piece * 2.1 + i * 1.7) * Math.cos(i * 0.6 + piece))));

/** A take to cut by its words. As in the app, what is cut stays, struck through, and can come back. */
export function Cut() {
  const [cut, setCut] = useState<number[]>([]);
  const clean = FILLERS.every((i) => cut.includes(i));
  const toggle = (piece: number) => setCut((now) => (now.includes(piece) ? now.filter((i) => i !== piece) : [...now, piece]));

  return (
    <section id="cut" className="gutter section">
      <div className="mx-auto max-w-5xl">
        <Heading title="Cut your video by its words" line="Press a phrase and it leaves the video. The picture and the sound follow." />
        <div className="mt-10 rounded-2xl bg-card p-5 sm:mt-14 sm:p-10">
          <div className="flex flex-wrap gap-x-1 gap-y-1.5 text-2xl leading-tight tracking-[-0.02em] sm:text-4xl">
            {TAKE.map(({ say }, i) => {
              const gone = cut.includes(i);
              return (
                <button
                  key={say}
                  aria-pressed={gone}
                  aria-label={`Cut: ${say}`}
                  onClick={() => toggle(i)}
                  className={cn(
                    "focus-ring cursor-pointer touch-manipulation rounded-lg px-1.5 py-1 text-left decoration-2 transition-colors duration-(--motion-press) hover:bg-fill",
                    gone && "text-muted-foreground line-through",
                  )}
                >
                  {say}
                </button>
              );
            })}
          </div>

          <div aria-hidden className="mt-10 flex h-16 rounded-lg bg-stage sm:h-20">
            {TAKE.map(({ say, seconds }, i) => (
              <div key={say} className="shrink-0 overflow-hidden transition-[width] duration-(--motion-slide) ease-(--ease)" style={{ width: cut.includes(i) ? 0 : `${(seconds / WHOLE) * 100}%` }}>
                <div className="mx-px flex h-full items-center gap-0.5 rounded-lg bg-fill-strong px-1.5 sm:gap-1 sm:px-3">
                  {bars(i, Math.round(seconds * 5)).map((height, b) => (
                    <span key={b} style={{ height: `${height}%` }} className="min-w-px flex-1 rounded-full bg-foreground/60" />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <p role="status" className="font-mono text-sm text-muted-foreground tabular-nums">
              <span className="text-foreground">{total(cut).toFixed(1)}</span> of {WHOLE.toFixed(1)} s
            </p>
            <Button className="pointer-coarse:h-11" onClick={() => setCut(clean ? [] : FILLERS)}>
              {clean ? "Put them back" : "Cut the fillers"}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
