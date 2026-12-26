import { cn } from "@/lib/utils";

/** The one italic word of a heading. */
export function Accent({ children }: { children: React.ReactNode }) {
  return <em className="font-serif text-[1.04em] font-normal tracking-[-0.02em] italic">{children}</em>;
}

/** The brackets of the LaunchXd mark, round whatever they are put in. */
export function Viewfinder({ className }: { className?: string }) {
  const corner = "absolute size-[var(--corner,1.75rem)] border-current";
  return (
    <span aria-hidden className={cn("pointer-events-none absolute inset-0 text-flare", className)}>
      <span className={cn(corner, "top-0 left-0 rounded-tl-sm border-t-3 border-l-3")} />
      <span className={cn(corner, "top-0 right-0 rounded-tr-sm border-t-3 border-r-3")} />
      <span className={cn(corner, "bottom-0 left-0 rounded-bl-sm border-b-3 border-l-3")} />
      <span className={cn(corner, "right-0 bottom-0 rounded-br-sm border-r-3 border-b-3")} />
    </span>
  );
}
