import { ArrowUp, ChevronDown, Link, Plus, X } from "lucide-react";
import { Press } from "@/components/app/parts";
import { cn } from "@/lib/utils";
import { FPS, POST } from "./moment";

/** A line with light running over it, while the agent works. */
export function Shimmer({ sweep, className, children }: { sweep: number; className?: string; children: string }) {
  return (
    <span
      className={cn("bg-clip-text bg-no-repeat text-transparent", className)}
      style={{
        backgroundImage: "linear-gradient(90deg, transparent calc(50% - 40px), #fff, transparent calc(50% + 40px)), linear-gradient(#a0a09f, #a0a09f)",
        backgroundSize: "250% 100%, auto",
        backgroundPosition: `${105 - sweep * 110}% center, 0 0`,
      }}
    >
      {children}
    </span>
  );
}

/** The box a change is typed into. The chat's is `tall`: the words have a line of their own, over a row of choices. */
export function Composer({ text, placeholder, link, tall }: { text: string; placeholder: string; link?: boolean; tall?: boolean }) {
  return (
    <div className="rounded-xl bg-fill p-1.5">
      {link && (
        <p className="arrive mx-1 mb-1 flex w-fit items-center gap-1.5 rounded-md bg-fill-strong px-2 py-1 text-xs">
          <Link className="size-3.5 shrink-0" /> {POST} <X className="size-3" />
        </p>
      )}
      <div className={cn("flex items-end gap-1", tall && "flex-wrap")}>
        <p className={cn("min-h-8 px-2 py-1 text-sm leading-6", tall ? "w-full" : "min-w-0 flex-1 truncate", !text && "text-muted-foreground")}>
          {text || placeholder}
          {text && <span className="ml-px inline-block h-[1.15em] w-px bg-foreground align-text-bottom" />}
        </p>
        <Press icon>
          <Plus />
        </Press>
        {tall && (
          <span className="flex min-w-0 flex-1 items-center">
            {["Auto", "Default", "Effort"].map((name) => (
              <Press key={name} className="gap-1 px-1.5">
                {name} <ChevronDown />
              </Press>
            ))}
          </span>
        )}
        <Press icon face="white" className={cn(!text && "opacity-45")}>
          <ArrowUp />
        </Press>
      </div>
    </div>
  );
}

export const clock = (at: number) => {
  const frame = Math.round(at);
  const s = Math.floor(frame / FPS);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}.${String(Math.floor(((frame % FPS) / FPS) * 100)).padStart(2, "0")}`;
};
