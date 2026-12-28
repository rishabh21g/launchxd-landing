import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/* The faces of the app's controls, from launchxd/editor/src/components. Nothing here can be pressed: the app is a picture on this page. */

const FACES = { fill: "bg-fill text-foreground", flat: "text-muted-foreground", white: "bg-paper text-ink" };

export function Press({ face = "flat", icon, className, children }: { face?: keyof typeof FACES; icon?: boolean; className?: string; children: ReactNode }) {
  return (
    <span className={cn("inline-flex h-8 shrink-0 items-center justify-center gap-1.5 text-xs font-medium whitespace-nowrap [&_svg]:size-4 [&_svg]:shrink-0", icon ? "w-8 rounded-full" : "rounded-lg px-3.5", FACES[face], className)}>
      {children}
    </span>
  );
}

/** A row of tabs: one soft fill under the chosen one. */
export function Choices({ all, now, className }: { all: readonly string[]; now: string; className?: string }) {
  return (
    <span className={cn("flex items-center gap-0.5", className)}>
      {all.map((name) => (
        <span key={name} className={cn("flex h-8 shrink-0 items-center rounded-lg px-3 text-xs font-medium whitespace-nowrap", name === now ? "bg-fill-strong text-foreground" : "text-muted-foreground")}>
          {name}
        </span>
      ))}
    </span>
  );
}

/** The colour icon of a place. */
export const Art = ({ name, className }: { name: string; className?: string }) => (
  // eslint-disable-next-line @next/next/no-img-element -- an SVG of 2 KB, which has nothing to be optimised
  <img src={`/icons/${name}.svg`} alt="" width={24} height={24} className={cn("size-5 shrink-0", className)} />
);

export const Mark = ({ className }: { className?: string }) => (
  // eslint-disable-next-line @next/next/no-img-element -- as above
  <img src="/brand/mark-dark.svg" alt="" width={24} height={24} className={cn("size-6 shrink-0", className)} />
);

export const Card = ({ className, children }: { className?: string; children: ReactNode }) => <div className={cn("overflow-hidden rounded-xl border bg-elevated", className)}>{children}</div>;

export const Badge = ({ className, children }: { className?: string; children: ReactNode }) => (
  <span className={cn("inline-flex h-5 shrink-0 items-center rounded-md bg-secondary px-1.5 text-[11px] font-medium whitespace-nowrap", className)}>{children}</span>
);

/** One value in the Controls panel: the row is the slider, the list, the colour or the switch. */
export function Row({ label, value, share, colour, on }: { label: string; value?: string; share?: number; colour?: string; on?: boolean }) {
  return (
    <span className="relative flex h-8 items-center justify-between overflow-hidden rounded-lg bg-fill px-3 text-xs">
      {share !== undefined && <span className="absolute inset-y-0 left-0 bg-fill-strong" style={{ width: `${share}%` }} />}
      <span className="relative text-muted-foreground">{label}</span>
      {value && <span className="relative font-mono tabular-nums">{value}</span>}
      {colour && <span className={cn("relative size-4 rounded-full border border-border-strong", colour)} />}
      {on !== undefined && (
        <span className={cn("relative flex h-4 w-7 items-center rounded-full p-0.5", on ? "justify-end bg-paper" : "bg-fill-press")}>
          <span className={cn("size-3 rounded-full", on ? "bg-ink" : "bg-paper")} />
        </span>
      )}
    </span>
  );
}

export const Head = ({ icon: Icon, children }: { icon: LucideIcon; children: string }) => (
  <p className="flex h-8 items-center gap-2 text-xs font-medium">
    <Icon className="size-4 text-muted-foreground" /> {children}
  </p>
);
