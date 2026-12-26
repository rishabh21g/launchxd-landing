import { ArrowUp, ChevronDown, Link, Paperclip, X, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { FPS, POST } from "./moment";

/** The face of the editor's button. Nothing here can be pressed: the editor is a picture on this page. */
export function Press({ surface = "flat", icon, className, children }: { surface?: "flat" | "control" | "fill"; icon?: boolean; className?: string; children: React.ReactNode }) {
  return (
    <span data-surface={surface} className={cn("inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-lg text-xs font-medium whitespace-nowrap [&_svg]:size-4 [&_svg]:shrink-0", icon ? "w-8" : "px-3.5", className)}>
      {children}
    </span>
  );
}

/** The closed face of a menu. */
export function Choice({ quiet, children }: { quiet?: boolean; children: string }) {
  return (
    <span data-surface={quiet ? undefined : "control"} className={cn("inline-flex h-8 min-w-0 items-center justify-between rounded-lg text-xs font-medium tracking-[-0.015em]", quiet ? "gap-1 bg-(--quiet) px-1.5" : "gap-2 px-3")}>
      <span className="truncate">{children}</span>
      <ChevronDown strokeWidth={1.75} className="size-4 shrink-0 text-muted-foreground" />
    </span>
  );
}

/** A line with light running over it, while the agent works. */
export function Shimmer({ sweep, className, children }: { sweep: number; className?: string; children: string }) {
  return (
    <span
      className={cn("bg-clip-text bg-no-repeat text-transparent", className)}
      style={{
        backgroundImage: "linear-gradient(90deg, transparent calc(50% - 40px), #fff, transparent calc(50% + 40px)), linear-gradient(#8a8a93, #8a8a93)",
        backgroundSize: "250% 100%, auto",
        backgroundPosition: `${105 - sweep * 110}% center, 0 0`,
      }}
    >
      {children}
    </span>
  );
}

/** Something added to a message, by name. */
function Chip({ icon: At, name }: { icon: LucideIcon; name: string }) {
  return (
    <span className="flex max-w-52 items-center gap-1.5 rounded-md bg-muted py-1 pr-1 pl-2 text-xs">
      <At className="size-3.5 shrink-0" />
      <span className="truncate">{name}</span>
      <span className="p-0.5">
        <X className="size-3" />
      </span>
    </span>
  );
}

/** The box a change is typed into. The chat's is `tall`: the words have a line of their own, over a row of choices. */
export function Composer({ text, placeholder, link, tall }: { text: string; placeholder: string; link?: boolean; tall?: boolean }) {
  return (
    <div data-surface="field" className={cn("rounded-lg p-1.5", text && "outline-1 outline-primary")}>
      {link && (
        <div className="mb-1 flex animate-in flex-wrap gap-1.5 px-1 duration-300 fade-in-0 zoom-in-95">
          <Chip icon={Link} name={POST} />
        </div>
      )}
      <div className={cn("flex items-end gap-1", tall && "flex-wrap")}>
        <p className={cn("min-h-8 px-2 py-1 text-sm leading-6", tall ? "w-full" : "min-w-0 flex-1 truncate", !text && "text-muted-foreground/85")}>
          {text || placeholder}
          {text && <span className="ml-px inline-block h-[1.15em] w-px bg-foreground align-text-bottom" />}
        </p>
        <Press icon>
          <Paperclip />
        </Press>
        {tall && (
          <div className="flex min-w-0 flex-1 items-center gap-1.5">
            <Choice quiet>Auto</Choice>
            <Choice quiet>Default</Choice>
            <Choice quiet>Effort</Choice>
          </div>
        )}
        <Press icon surface="fill" className={cn(!text && "opacity-45")}>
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
