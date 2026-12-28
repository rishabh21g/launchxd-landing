import { cn } from "@/lib/utils";

/** Cue, the character: the play wedge of the LaunchXd mark with eyes. It blinks, and that is all it does. */
export function Cue({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" aria-hidden className={cn("size-24 overflow-visible", className)}>
      <path d="M40 37 85 60 40 83Z" fill="var(--flare)" stroke="var(--flare)" strokeWidth="24" strokeLinejoin="round" />
      <g fill="var(--ink)" className="origin-center animate-[blink_4.5s_linear_infinite] [transform-box:fill-box] motion-reduce:animate-none">
        <ellipse cx="48" cy="58" rx="4.5" ry="9.5" />
        <ellipse cx="66" cy="58" rx="4.5" ry="9.5" />
      </g>
    </svg>
  );
}
