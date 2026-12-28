import { ArrowLeft, ChevronDown, FastForward, Film, MousePointer2, PanelLeft, PanelRight, Pause, Play, Plus, Proportions, Rewind, Timer, Type, Upload, Volume2 } from "lucide-react";
import { memo, type ReactNode } from "react";
import { Fit } from "@/components/app/fit";
import { Choices, Mark, Press } from "@/components/app/parts";
import { cn } from "@/lib/utils";
import { Chat } from "./chat";
import { FRAMES, type Moment } from "./moment";
import { clock } from "./parts";
import { Viewer } from "./viewer";

export const PANEL = "min-w-0 overflow-hidden rounded-xl border bg-elevated";

/** The bar over an open film: the way back to the projects, its name, and Export. */
export const TopBar = memo(function TopBar({ name }: { name: string }) {
  return (
    <div className="flex h-9 shrink-0 items-center gap-2 px-1 text-sm">
      <Press className="px-2">
        <ArrowLeft /> Projects
      </Press>
      <Press icon className="@max-3xl:hidden">
        <PanelLeft />
      </Press>
      <Mark className="ml-1 size-5 @max-3xl:hidden" />
      <span className="truncate text-[15px] font-semibold tracking-[-0.03em]">{name}</span>
      <Press className="@max-3xl:hidden">
        <Plus /> New
      </Press>
      <Press className="ml-auto @max-3xl:hidden">
        Claude Code <ChevronDown />
      </Press>
      <Press face="white" className="@max-3xl:ml-auto">
        <Upload /> Export
      </Press>
      <Press icon className="@max-3xl:hidden">
        <PanelRight />
      </Press>
    </div>
  );
});

/** The buttons under the film. `rail` takes the place of the line when a timeline shows the time. */
export function Transport({ frame, playing, total = FRAMES, rail = true }: { frame: number; playing: boolean; total?: number; rail?: boolean }) {
  const share = `${(frame / (total - 1)) * 100}%`;
  return (
    <div className="flex h-14 shrink-0 items-center gap-1 border-t px-3">
      <Press icon>
        <Rewind />
      </Press>
      <Press icon face="fill" className="size-9 [&_svg]:fill-current">
        {playing ? <Pause /> : <Play />}
      </Press>
      <Press icon>
        <FastForward />
      </Press>
      <span className="w-20 shrink-0 pl-2 font-mono text-xs tabular-nums">{clock(frame)}</span>
      <span className="relative flex h-5 min-w-0 flex-1 items-center">
        {rail && (
          <>
            <span className="h-1 w-full overflow-hidden rounded-full bg-fill-strong">
              <span className="block h-full bg-flare" style={{ width: share }} />
            </span>
            <span className="absolute size-3 -translate-x-1/2 rounded-full bg-foreground" style={{ left: share }} />
          </>
        )}
      </span>
      <span className="shrink-0 px-3 font-mono text-xs whitespace-nowrap text-muted-foreground tabular-nums @max-3xl:hidden">
        {Math.round(frame)} / {total - 1} f
      </span>
      <Press icon className="@max-3xl:hidden">
        <Volume2 />
      </Press>
    </div>
  );
}

/** What is known of the film, or of the thing that is picked in it. */
function Side({ picked }: { picked: boolean }) {
  return (
    <div className="p-3">
      <Choices all={["Controls", "Library", "Taste"]} now="Controls" />
      {picked && (
        <div className="px-1 pt-4 text-sm">
          <p className="flex items-center gap-2 font-medium">
            <Type className="size-4" /> Words
          </p>
          <p className="mt-1.5">Too many tabs</p>
          <p className="mt-1.5 font-mono text-xs text-muted-foreground">opening/Title.tsx:12</p>
        </div>
      )}
      <p className="flex flex-wrap gap-x-4 gap-y-1 px-1 pt-4 text-xs text-muted-foreground tabular-nums [&_svg]:size-4 [&>span]:flex [&>span]:items-center [&>span]:gap-1.5">
        <span>
          <Proportions /> 1920 × 1080
        </span>
        <span>
          <Film /> 30 fps
        </span>
        <span>
          <Timer /> 20.0 s
        </span>
      </p>
      {!picked && (
        <p className="flex items-center gap-2 px-1 pt-4 text-xs text-muted-foreground">
          <MousePointer2 className="size-4 shrink-0" /> Click anything in the film to change it.
        </p>
      )}
    </div>
  );
}

export const Desk = ({ design, children, className }: { design?: { small: number; wide: number }; children: ReactNode; className?: string }) => (
  <Fit design={design} className={className}>
    <div className="flex h-full flex-col gap-2 bg-stage p-2">{children}</div>
  </Fit>
);

/** The widths the editor is laid out at. A phone sees half of it at a time: the chat, or the film. */
export const DESIGN = { small: 800, wide: 1280 };

/** A film that agents made, open in the editor. It only shows a moment. */
export function Editor({ now, className }: { now: Moment; className?: string }) {
  return (
    <Desk design={DESIGN} className={className}>
      <TopBar name="Tab manager" />
      <div className="flex min-h-0 flex-1 gap-2">
        <div className={cn(PANEL, "w-75 shrink-0 max-sm:w-[calc(50%-0.25rem)]")}>
          <Chat draft={now.draft} link={now.link} brief={now.brief} restyle={now.restyle} picked={now.picked} sweep={now.sweep} time={clock(now.frame)} />
        </div>
        <div className={cn(PANEL, "flex flex-1 flex-col")}>
          <Viewer brief={now.brief} look={now.look} frame={now.frame} picked={now.picked} ask={now.ask} sweep={now.sweep} />
          <Transport frame={now.frame} playing={now.playing} />
        </div>
        <div className={cn(PANEL, "w-66 shrink-0 @max-7xl:hidden")}>
          <Side picked={now.picked} />
        </div>
      </div>
    </Desk>
  );
}
