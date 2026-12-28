import Image from "next/image";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** The painting, seen up close: `focus` is the part that is shown. */
export const Painting = ({ focus = "50% 60%", zoom = 1 }: { focus?: string; zoom?: number }) => (
  <Image src="/twilight.webp" alt="" fill sizes="(min-width: 1024px) 24rem, 60vw" draggable={false} className="object-cover" style={{ objectPosition: focus, transform: `scale(${zoom})`, transformOrigin: focus }} />
);

const word = "absolute font-heading font-medium leading-[0.95] tracking-[-0.02em]";

/** Covers of posts that do not exist, drawn for this page. */
export const COVERS: Record<string, ReactNode> = {
  question: (
    <span className="absolute inset-0 bg-[#e9e4da] text-ink">
      <span className={cn(word, "bottom-[8%] left-[7%] text-[15cqw]")}>
        Why is it
        <br />
        always dark?
      </span>
    </span>
  ),
  room: (
    <>
      <Painting focus="20% 80%" zoom={1.6} />
      <span className={cn(word, "top-[8%] left-[7%] text-[14cqw] text-paper")}>One lamp</span>
    </>
  ),
  steps: (
    <span className="absolute inset-0 bg-[#26352f] text-[#dfe9d9]">
      <span className={cn(word, "top-[6%] left-[7%] text-[46cqw]")}>3</span>
      <span className={cn(word, "right-[7%] bottom-[8%] text-right text-[12cqw]")}>
        shots,
        <br />
        one take
      </span>
    </span>
  ),
  before: (
    <>
      <Painting focus="75% 40%" zoom={2} />
      <span className="absolute inset-y-0 left-0 w-1/2 overflow-hidden bg-ink/75" />
      <span className="absolute inset-y-0 left-1/2 w-px bg-paper" />
    </>
  ),
  sound: (
    <span className="absolute inset-0 flex items-center justify-center gap-[2.5%] bg-[#d8ddea] text-[#1d2440]">
      {[18, 34, 62, 28, 78, 50, 90, 40, 66, 24, 44, 16].map((height, i) => (
        <span key={i} className="w-[3.5%] rounded-full bg-current" style={{ height: `${height * 0.6}%` }} />
      ))}
    </span>
  ),
  words: (
    <span className="absolute inset-0 bg-[#3a2220] text-[#f3ddcf]">
      <span className={cn(word, "top-1/2 left-1/2 -translate-1/2 text-[17cqw] whitespace-nowrap")}>Say less.</span>
    </span>
  ),
};

export const Cover = ({ name, className }: { name: keyof typeof COVERS; className?: string }) => <span className={cn("@container relative block overflow-hidden", className)}>{COVERS[name]}</span>;
