import { Check, Clock, Link, Type, Undo2, X } from "lucide-react";
import { memo } from "react";
import { cn } from "@/lib/utils";
import { BRIEF, POST, REST, RESTYLE, type Moment, type Phase } from "./moment";
import { Press } from "@/components/app/parts";
import { clock, Composer, Shimmer } from "./parts";

/** Opens to its own height, so what is above it slides up. */
function Grow({ open, children }: { open: boolean; children: React.ReactNode }) {
  return (
    <div className={cn("grid transition-[grid-template-rows,opacity] duration-(--motion-fold) ease-(--ease)", open ? "grid-rows-[1fr]" : "grid-rows-[0fr] opacity-0")}>
      <div className="min-h-0 overflow-hidden">{children}</div>
    </div>
  );
}

type EditProps = { phase: Phase; quiet?: boolean; request: string; at: number; link?: string; step: string; sweep: number; added: number; removed: number; answer: string };

/** One change: what was asked for, and what came of it. */
function Edit({ phase, quiet, request, at, link, step, sweep, added, removed, answer }: EditProps) {
  return (
    <Grow open={phase !== "none"}>
      <div className="flex flex-col pt-6 text-sm">
        <div className="ml-8 flex flex-col gap-1 self-end rounded-xl bg-muted px-3 py-2">
          <p className={cn(quiet && "text-muted-foreground")}>{request}</p>
          {link && (
            <p className="flex items-center gap-1 text-xs text-muted-foreground">
              <Link className="size-3.5 shrink-0" />
              <span className="truncate">{link}</span>
            </p>
          )}
          <p className="flex h-6 items-center font-mono text-xs font-medium text-muted-foreground tabular-nums">{clock(at)}</p>
        </div>
        <div className="mt-2.5 flex min-h-8 items-center gap-1.5 text-xs">
          {phase === "done" ? (
            <>
              <span className="flex items-center gap-1.5 text-muted-foreground">
                <Check className="size-3.5" /> Kept
              </span>
              <span className="px-1.5 font-mono font-medium text-muted-foreground tabular-nums">
                +{added} −{removed}
              </span>
              <Press icon className="ml-auto">
                <Undo2 />
              </Press>
            </>
          ) : (
            <Shimmer sweep={sweep}>{step}</Shimmer>
          )}
        </div>
        <Grow open={phase === "done"}>
          <p className={cn("pt-2 leading-relaxed", quiet && "text-muted-foreground")}>{answer}</p>
        </Grow>
      </div>
    </Grow>
  );
}

type Props = Pick<Moment, "draft" | "link" | "brief" | "restyle" | "picked" | "sweep"> & { time: string };

/** The conversation about the film, and the box a change is typed into. */
export const Chat = memo(function Chat({ draft, link, brief, restyle, picked, sweep, time }: Props) {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex min-h-0 flex-1 flex-col justify-end overflow-hidden px-4 pb-4">
        <div className="shrink-0">
          <Edit
            phase={brief}
            quiet={restyle !== "none"}
            request={BRIEF}
            at={0}
            step="Drawing the opening scene"
            sweep={sweep}
            added={58}
            removed={0}
            answer="Your film opens on “Too many tabs”. Nothing else is on screen, and the full stop lands last."
          />
          <Edit
            phase={restyle}
            request={RESTYLE}
            link={POST}
            at={REST}
            step="Measuring the post’s pace, colours and layout"
            sweep={sweep}
            added={21}
            removed={14}
            answer="The film now has the post’s dark ground, tight type and steady pace. No frame of it is copied."
          />
        </div>
      </div>
      <div className="shrink-0 px-3 pt-2 pb-3">
        <div className="mb-1.5 flex h-6 items-center gap-2 px-1 text-xs text-muted-foreground">
          {picked && (
            <span className="flex h-6 items-center gap-1.5 rounded-md bg-fill px-2.5 text-[11px] font-medium text-foreground">
              <Type className="size-3" /> Words <X className="size-3 opacity-60" />
            </span>
          )}
          <span className="flex items-center gap-1.5 font-mono tabular-nums">
            <Clock className="size-3.5" /> {time}
          </span>
        </div>
        <Composer tall text={draft} link={link} placeholder="Say a change, or / for skills" />
      </div>
    </div>
  );
});
