import { CornerLeftUp, Type, X } from "lucide-react";
import Image from "next/image";
import { memo } from "react";
import { cn } from "@/lib/utils";
import type { Moment } from "./moment";
import { Composer, Press, Shimmer } from "./parts";

const WORDS = ["Too", "many", "tabs"];
/** How far something that starts on a frame has come, slowing down as it lands. */
const landed = (frame: number, from: number, length: number) => 1 - (1 - Math.min(1, Math.max(0, (frame - from) / length))) ** 4;

/** The mark's four brackets, drawn round something in the film. */
function Brackets() {
  const corner = "absolute size-5 border-primary drop-shadow-[0_0_1px_var(--ink)] max-sm:size-3";
  return (
    <span className="absolute -inset-x-[3cqw] -inset-y-[0.6cqw]">
      <i className={cn(corner, "top-0 left-0 rounded-tl-sm border-t-3 border-l-3")} />
      <i className={cn(corner, "top-0 right-0 rounded-tr-sm border-t-3 border-r-3")} />
      <i className={cn(corner, "bottom-0 left-0 rounded-bl-sm border-b-3 border-l-3")} />
      <i className={cn(corner, "right-0 bottom-0 rounded-br-sm border-r-3 border-b-3")} />
    </span>
  );
}

/** One frame of the film. It is sized in parts of its own width, as a real one is. */
function Picture({ frame, post, picked }: { frame: number; post?: boolean; picked?: boolean }) {
  return (
    <div className={cn("absolute inset-0 overflow-hidden rounded-sm", post ? "bg-ink text-paper" : "bg-[#f4f6f8] text-ink")}>
      {post && <span className="absolute top-[62%] left-1/2 size-[46cqw] rounded-full bg-flare" style={{ transform: `translate(-50%, ${(1 - landed(frame, 0, 84)) * 50}%)` }} />}
      <div className={cn("absolute top-[38%] left-1/2 flex -translate-1/2 items-baseline gap-[0.24em] text-[8.4cqw] leading-[1.25] whitespace-nowrap", post ? "font-semibold tracking-[-0.055em]" : "font-medium tracking-[-0.03em]")}>
        {WORDS.map((word, i) => (
          <span key={word} className="overflow-hidden pr-[0.06em]">
            <span className="block" style={{ transform: `translateY(${(1 - landed(frame, 8 + i * 18, 20)) * 105}%)` }}>
              {word}
            </span>
          </span>
        ))}
        <span className={cn("-ml-[0.2em] size-[0.26em] rounded-full", post ? "bg-flare" : "bg-[#97c1ff]")} style={{ transform: `scale(${landed(frame, 66, 14)})` }} />
        {picked && <Brackets />}
      </div>
    </div>
  );
}

/** What was picked in the film, and the box that asks what to do with it. */
function Ask({ text, beam }: { text: string; beam: number }) {
  return (
    <div data-surface="overlay" className="absolute top-[56%] left-1/2 z-10 w-[380px] -translate-x-1/2 rounded-xl p-2 max-sm:w-[320px]">
      <span className="absolute inset-0 rounded-[inherit] border border-transparent mask-[linear-gradient(transparent,transparent),linear-gradient(#000,#000)] mask-intersect [mask-clip:padding-box,border-box]">
        <span className="absolute aspect-square w-[70px] bg-linear-to-l from-flare via-paper to-transparent" style={{ offsetPath: "rect(0 auto auto 0 round 70px)", offsetDistance: `${beam * 100}%` }} />
      </span>
      <div className="flex h-8 items-center gap-2 pb-1.5 pl-1.5 text-xs">
        <Type className="size-4 shrink-0 text-primary" />
        <span className="font-medium">Words</span>
        <span className="truncate font-mono text-muted-foreground">opening/Title.tsx:12</span>
        <span className="ml-auto flex">
          <Press icon>
            <CornerLeftUp />
          </Press>
          <Press icon>
            <X />
          </Press>
        </span>
      </div>
      <Composer text={text} placeholder="What should change?" />
    </div>
  );
}

/** The work itself, before there is a film to look at. */
function Workboard({ working, sweep }: { working: boolean; sweep: number }) {
  return (
    <div className="absolute inset-0 flex flex-col gap-3 overflow-hidden rounded-sm bg-(--stage) p-5">
      <div className="flex shrink-0 items-center gap-3">
        <Image src="/brand/mark-dark.svg" alt="" width={24} height={24} className="size-6" />
        <Shimmer sweep={sweep} className="text-lg font-medium tracking-[-0.02em]">
          {working ? "Drawing the opening scene" : "Getting started"}
        </Shimmer>
      </div>
      <p className="grid flex-1 place-items-center text-sm text-muted-foreground">Your film appears here as it is made</p>
    </div>
  );
}

type Props = Pick<Moment, "brief" | "look" | "frame" | "picked" | "ask" | "sweep" | "beam">;

/** The film, with what is picked in it. The post's look opens over the first one from the full stop. */
export const Viewer = memo(function Viewer({ brief, look, frame, picked, ask, sweep, beam }: Props) {
  return (
    <div className="grid min-h-0 min-w-0 flex-1 place-items-center p-5 max-sm:p-2">
      <div className="@container relative aspect-video w-full">
        {brief !== "done" && <Workboard working={brief === "working"} sweep={sweep} />}
        {brief === "done" && look < 1 && <Picture frame={frame} />}
        {brief === "done" && look > 0 && (
          <div className="absolute inset-0" style={{ clipPath: look < 1 ? `circle(${look * 105}% at 77% 41%)` : undefined }}>
            <Picture post frame={frame} picked={picked} />
          </div>
        )}
        {picked && <Ask text={ask} beam={beam} />}
      </div>
    </div>
  );
});
