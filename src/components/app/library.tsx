import { Bookmark, Copy, ExternalLink, Pause, Play, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { Choices, Press } from "./parts";
import { Page } from "./page";

/* Made-up recordings. The licences and the sources are of the kinds the app takes. */
const SOUNDS = [
  { title: "Paper sliding on wood", length: "1.8 s", from: "Example author, CC0 1.0, Freesound", kept: true },
  { title: "One soft key", length: "0.4 s", from: "Example author, CC0 1.0, Freesound", now: true },
  { title: "Drawer, closing slowly", length: "2.6 s", from: "Example author, CC BY 4.0, Wikimedia Commons", credit: true },
  { title: "Lamp switch", length: "0.3 s", from: "Example author, CC0 1.0, Freesound" },
  { title: "Room with a window open", length: "14 s", from: "Example author, Public Domain, Wikimedia Commons" },
  { title: "Camera shutter, close", length: "0.6 s", from: "Example author, CC BY 4.0, Freesound", credit: true },
  { title: "Page turning", length: "1.1 s", from: "Example author, CC0 1.0, Wikimedia Commons" },
  { title: "Rain on a roof", length: "20 s", from: "Example author, CC0 1.0, Freesound" },
];
const BARS = 64;
const wave = (seed: number) => Array.from({ length: BARS }, (_, i) => Math.round(8 + 84 * Math.abs(Math.sin(seed * 2.3 + i * 0.7) * Math.cos(i * 0.19 + seed)) * Math.exp(-((i - 14 - seed * 3) ** 2) / 900)));

export function LibraryView() {
  return (
    <Page icon="library" title="Library" tabs={<Choices all={["Pictures", "Videos", "3D", "Mockups", "Sounds", "Kept"]} now="Sounds" className="max-@2xl:-ml-1 max-@2xl:[&>*:nth-child(-n+3)]:hidden" />}>
      <div className="mb-5 flex max-w-xl gap-2">
        <span className="flex h-8 min-w-0 flex-1 items-center gap-2 rounded-lg bg-fill px-3 text-xs">
          <Search className="size-4 text-muted-foreground" /> paper sliding
        </span>
        <Press face="white">Search</Press>
      </div>
      <div className="grid gap-x-6 gap-y-1 @5xl:grid-cols-2">
        {SOUNDS.map(({ title, length, from, kept, now, credit }, row) => (
          <div key={title} className={cn("flex min-w-0 items-center gap-3 rounded-xl p-3", now && "bg-muted")}>
            <Press icon face="fill" className="size-9 [&_svg]:fill-current">
              {now ? <Pause /> : <Play />}
            </Press>
            <div className="min-w-0 flex-1">
              <p className="flex justify-between gap-3 text-sm leading-5 font-medium">
                <span className="truncate">{title}</span>
                <span className="shrink-0 text-xs font-normal text-muted-foreground tabular-nums">{length}</span>
              </p>
              <p className="my-1 flex h-9 items-center justify-between">
                {wave(row).map((height, i) => (
                  <span key={i} className={cn("w-0.5 rounded-full", now && i < BARS * 0.4 ? "bg-flare" : "bg-muted-foreground/60")} style={{ height: `${height}%` }} />
                ))}
              </p>
              <p className="truncate text-xs text-muted-foreground">{from}</p>
            </div>
            <span className="flex shrink-0 items-center max-@2xl:hidden">
              {credit && (
                <Press icon>
                  <Copy />
                </Press>
              )}
              <Press icon>
                <ExternalLink />
              </Press>
              <Press face={kept ? "flat" : "fill"}>
                <Bookmark className={cn(kept && "fill-current")} /> {kept ? "Kept" : "Keep"}
              </Press>
            </span>
          </div>
        ))}
      </div>
    </Page>
  );
}
