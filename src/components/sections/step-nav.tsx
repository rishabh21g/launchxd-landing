import { cn } from "@/lib/utils";

/** The steps of a pinned scene as buttons: a way to each one without scrolling, by pointer or keyboard. */
export function StepNav({ label, names, now, onGo }: { label: string; names: readonly string[]; now: number; onGo: (step: number) => void }) {
  return (
    <ol aria-label={label} className="flex gap-1.5 motion-reduce:hidden">
      {names.map((name, i) => (
        <li key={name}>
          <button aria-label={name} aria-current={i === now ? "step" : undefined} onClick={() => onGo(i)} className="focus-ring group grid h-8 w-10 cursor-pointer place-items-center rounded-md pointer-coarse:h-11">
            <span className={cn("h-1 w-full rounded-full transition-colors duration-(--motion-press)", i === now ? "bg-flare" : "bg-fill-strong group-hover:bg-muted-foreground")} />
          </button>
        </li>
      ))}
    </ol>
  );
}
