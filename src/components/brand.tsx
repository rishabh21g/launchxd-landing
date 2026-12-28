import { cn } from "@/lib/utils";

/** The brackets of the LaunchXd mark, round whatever they are put in. */
export function Viewfinder({ className }: { className?: string }) {
  const corner = "absolute size-[var(--corner,1.5rem)] border-current";
  return (
    <span aria-hidden className={cn("pointer-events-none absolute inset-0 text-flare", className)}>
      <span className={cn(corner, "top-0 left-0 rounded-tl-sm border-t-3 border-l-3")} />
      <span className={cn(corner, "top-0 right-0 rounded-tr-sm border-t-3 border-r-3")} />
      <span className={cn(corner, "bottom-0 left-0 rounded-bl-sm border-b-3 border-l-3")} />
      <span className={cn(corner, "right-0 bottom-0 rounded-br-sm border-r-3 border-b-3")} />
    </span>
  );
}

/** The start of a section: its name in the serif, and one line. */
export function Heading({ title, line, className }: { title: string; line?: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h2 className="font-serif text-title">{title}</h2>
      {line && <p className="mt-4 max-w-[52ch] text-lede text-pretty text-muted-foreground">{line}</p>}
    </div>
  );
}

/** What a link inside a sentence looks like. */
export const LINK = "focus-ring rounded-xs text-foreground underline decoration-border-strong underline-offset-4 hover:decoration-current";
/** The app on the page: one hairline round it, and no light of its own. */
export const WINDOW = "rounded-xl border max-sm:aspect-[3/4] sm:aspect-[16/10] lg:aspect-video";
