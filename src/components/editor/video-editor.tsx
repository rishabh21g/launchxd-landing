import { Captions, Contrast, Music, Search } from "lucide-react";
import { Painting } from "@/components/app/covers";
import { Choices, Head, Press, Row } from "@/components/app/parts";
import { cn } from "@/lib/utils";
import { Desk, PANEL, TopBar, Transport } from "./editor";

const CLIPS = [30, 18, 26, 26];
const LAYERS = [
  { name: "Title", from: 3, width: 22 },
  { name: "Zoom", from: 34, width: 16 },
  { name: "Title", from: 58, width: 18 },
];
const HEAD = 41;
const bars = (seed: number, n: number) => Array.from({ length: n }, (_, i) => Math.round(18 + 74 * Math.abs(Math.sin(seed * 2.1 + i * 1.7) * Math.cos(i * 0.6 + seed))));

/** The person's own video under its titles and zooms, with the playhead over both. */
function Timeline() {
  return (
    <div className="h-44 shrink-0 border-t px-4 pt-2 @3xl:h-48">
      <div className="flex h-7 items-center justify-between font-mono text-[10px] text-muted-foreground tabular-nums">
        {["0:00", "0:05", "0:10", "0:15", "0:20"].map((time) => (
          <span key={time}>{time}</span>
        ))}
      </div>
      <div className="relative">
        <div className="flex h-16 gap-0.5 @3xl:h-18">
          {CLIPS.map((width, i) => (
            <div key={i} className={cn("flex items-center gap-0.5 overflow-hidden rounded-lg px-2", i === 1 ? "bg-accent ring-1 ring-foreground/60 ring-inset" : "bg-fill-strong")} style={{ width: `${width}%` }}>
              {bars(i, width * 2).map((height, b) => (
                <span key={b} className="min-w-px flex-1 rounded-full bg-foreground/45" style={{ height: `${height}%` }} />
              ))}
            </div>
          ))}
        </div>
        <div className="relative mt-1.5 h-7">
          {LAYERS.map(({ name, from, width }, i) => (
            <span key={i} className="absolute inset-y-0 flex items-center overflow-hidden rounded-md bg-fill-strong px-2 text-[11px] font-medium" style={{ left: `${from}%`, width: `${width}%` }}>
              {name}
            </span>
          ))}
        </div>
        <span className="absolute -top-1 -bottom-2 w-0.5 rounded-full bg-flare" style={{ left: `${HEAD}%` }} />
      </div>
    </div>
  );
}

/** A video of the person's own, open in the editor: the picture, its timeline, and a row for each thing that can be set by hand. */
export function VideoEditor({ className }: { className?: string }) {
  return (
    <Desk className={className}>
      <TopBar name="One lamp" />
      <div className="flex min-h-0 flex-1 gap-2">
        <div className={cn(PANEL, "flex flex-1 flex-col")}>
          <div className="grid min-h-0 flex-1 place-items-center p-3 @3xl:p-4">
            <div className="@container relative aspect-video h-full max-w-full overflow-hidden rounded-sm">
              <Painting />
              <p className="absolute top-[9%] left-[6%] font-heading font-medium text-[9cqw] leading-none text-paper">One lamp</p>
              <p className="absolute inset-x-0 bottom-[9%] text-center text-[4cqw] leading-none font-semibold text-paper">
                and the whole room <span className="rounded-[0.6cqw] bg-paper px-[1cqw] text-ink">changes</span>
              </p>
            </div>
          </div>
          <Timeline />
          <Transport frame={246} total={600} playing={false} rail={false} />
        </div>
        <div className={cn(PANEL, "w-76 shrink-0 p-3 @max-3xl:hidden")}>
          <Choices all={["Controls", "Transcript", "Plan"]} now="Controls" />
          <div className="mt-3 grid gap-1.5">
            <Head icon={Captions}>Captions</Head>
            <Row label="Show" on />
            <Row label="Size" value="64" share={42} />
            <Row label="Colour" colour="bg-paper" />
            <Row label="From top" value="86%" share={86} />
            <Head icon={Search}>Zoom</Head>
            <Row label="Strength" value="1.2×" share={7} />
            <Head icon={Contrast}>Grade</Head>
            <Row label="Brightness" value="104%" share={52} />
            <Row label="Contrast" value="110%" share={56} />
            <Row label="Warmth" value="+8" share={54} />
            <Head icon={Music}>Music</Head>
            <Row label="Level" value="22%" share={22} />
          </div>
          <Press face="fill" className="mt-3 w-full">
            Edit it for me
          </Press>
        </div>
      </div>
    </Desk>
  );
}
