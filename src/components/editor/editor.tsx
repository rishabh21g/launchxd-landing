import { FastForward, Keyboard, PanelLeft, PanelRight, Pause, Play, Plus, Rewind, Upload, Volume2 } from "lucide-react";
import Image from "next/image";
import { memo } from "react";
import { cn } from "@/lib/utils";
import { Chat } from "./chat";
import styles from "./editor.module.css";
import { FRAMES, type Moment } from "./moment";
import { Choice, clock, Press } from "./parts";
import { Viewer } from "./viewer";

const TopBar = memo(function TopBar() {
  return (
    <div className="flex h-9 shrink-0 items-center gap-2 px-1 text-sm">
      <Press icon>
        <PanelLeft />
      </Press>
      <Image src="/brand/mark-dark.svg" alt="" width={20} height={20} className="ml-1 size-5" />
      <span className="text-[15px] font-semibold tracking-[-0.03em]">demo</span>
      <Press>
        <Plus /> New
      </Press>
      <span className="ml-auto flex shrink-0 items-center gap-2">
        <i className="size-1.5 rounded-full bg-[#34d399]" />
        <Choice>Claude Code</Choice>
      </span>
      <Press icon>
        <Keyboard />
      </Press>
      <Press surface="fill">
        <Upload /> Export
      </Press>
      <Press icon>
        <PanelRight />
      </Press>
    </div>
  );
});

function Transport({ frame, playing }: Pick<Moment, "frame" | "playing">) {
  const share = `${(frame / (FRAMES - 1)) * 100}%`;
  return (
    <div className="flex h-14 shrink-0 items-center gap-1 border-t px-3">
      <Press icon className="size-9">
        <Rewind />
      </Press>
      <Press icon surface="control" className="size-9 [&_svg]:fill-current">
        {playing ? <Pause /> : <Play />}
      </Press>
      <Press icon className="size-9">
        <FastForward />
      </Press>
      <span className="w-20 shrink-0 pl-2 font-mono text-xs tabular-nums">{clock(frame)}</span>
      <span className="relative flex h-5 min-w-0 flex-1 items-center">
        <span data-surface="well" className="relative h-2 w-full rounded-full">
          <span className="absolute inset-y-0 left-0 rounded-full bg-flare" style={{ width: share }} />
        </span>
        <span className="absolute size-5 -translate-x-1/2 rounded-full border-2 border-background bg-foreground shadow-[0_1px_4px_rgba(0,0,0,0.35)]" style={{ left: share }} />
      </span>
      <span className="min-w-24 shrink-0 px-3 text-right font-mono text-xs whitespace-nowrap text-muted-foreground tabular-nums max-sm:hidden">
        {Math.round(frame)} / {FRAMES - 1} f
      </span>
      <Press icon className="size-9 max-sm:hidden">
        <Volume2 />
      </Press>
    </div>
  );
}

/** The size the editor is laid out at, and the part of it that fills the frame. A phone shows one of its two panels at a time. */
export const DESIGN = { wide: { width: 1440, height: 810 }, small: { width: 372, height: 360 } };

/** LaunchXd's editor, drawn with its own markup and tokens. It only shows a moment; nothing in it can be used. */
export function Editor({ now, className }: { now: Moment; className?: string }) {
  return (
    <div aria-hidden inert className={cn(styles.root, "flex h-[810px] w-[1440px] flex-col gap-2 p-2 text-left select-none max-sm:h-[360px] max-sm:w-[744px]", className)}>
      <TopBar />
      <div className="flex min-h-0 flex-1">
        <div data-surface="panel" className="w-[340px] shrink-0 overflow-hidden rounded-xl max-sm:w-[360px]">
          <Chat draft={now.draft} link={now.link} brief={now.brief} restyle={now.restyle} picked={now.picked} sweep={now.sweep} time={clock(now.frame)} />
        </div>
        <div className="flex w-2 shrink-0 items-center justify-center">
          <span className="h-10 w-1 rounded-full bg-(--border-strong)" />
        </div>
        <div data-surface="panel" className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-xl">
          <Viewer brief={now.brief} look={now.look} frame={now.frame} picked={now.picked} ask={now.ask} sweep={now.sweep} beam={now.beam} />
          <Transport frame={now.frame} playing={now.playing} />
        </div>
        <div className="flex w-2 shrink-0 items-center justify-center max-sm:hidden">
          <span className="h-10 w-1 rounded-full bg-(--border-strong)" />
        </div>
      </div>
    </div>
  );
}
