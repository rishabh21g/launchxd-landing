import Image from "next/image";
import { cn } from "@/lib/utils";
import { Painting } from "./covers";
import { Art, Card, Press } from "./parts";

const PARTS = [
  ["kit", "Brand kit"],
  ["aesthetic", "Aesthetic"],
  ["audience", "Audience"],
  ["competitors", "Competitors"],
  ["ideas", "Ideas"],
  ["posts", "Posts"],
  ["channels", "Channels"],
];
const COLOURS = [
  ["bg-ink", "Ground", "#141414"],
  ["bg-paper", "Words", "#FCFCFB"],
  ["bg-flare", "Accent", "#FF5B2E"],
];

/** The workspace of LaunchXd itself, so that everything in it is real. */
export function WorkspaceView() {
  return (
    <div className="flex h-full">
      <div className="w-52 shrink-0 border-r @max-3xl:hidden">
        <p className="flex h-16 items-center px-5 text-base font-medium">LaunchXd</p>
        <div className="grid gap-0.5 px-3">
          {PARTS.map(([icon, name], i) => (
            <p key={icon} className={cn("flex h-9 items-center gap-3 rounded-lg px-2.5 text-sm", i ? "text-muted-foreground" : "bg-accent")}>
              <Art name={icon} /> {name}
            </p>
          ))}
        </div>
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-16 shrink-0 items-center gap-3 border-b px-4 @3xl:px-6">
          <Art name="kit" className="size-6" />
          <span className="text-sm font-medium">Brand kit</span>
          <Press face="fill" className="ml-auto">
            Research again
          </Press>
        </div>
        <div className="grid min-h-0 flex-1 auto-rows-min gap-4 overflow-hidden p-4 @2xl:grid-cols-2 @3xl:p-6">
          <Card className="p-5">
            <p className="text-sm font-medium">Colours</p>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {COLOURS.map(([tone, use, hex]) => (
                <div key={hex}>
                  <span className={cn("block h-16 rounded-lg border", tone)} />
                  <p className="mt-2 text-xs">{use}</p>
                  <p className="font-mono text-[11px] text-muted-foreground">{hex}</p>
                </div>
              ))}
            </div>
          </Card>
          <Card className="p-5">
            <p className="text-sm font-medium">Type</p>
            <p className="mt-3 font-heading font-medium text-4xl tracking-[-0.02em]">Instrument Sans</p>
            <p className="mt-1 text-2xl font-medium tracking-[-0.03em]">Schibsted Grotesk</p>
            <p className="mt-2 font-mono text-sm text-muted-foreground">Geist Mono</p>
          </Card>
          <Card className="p-5">
            <p className="text-sm font-medium">Logo</p>
            <div className="grid h-36 place-items-center">
              <Image src="/brand/lockup-dark.svg" alt="" width={489} height={148} unoptimized draggable={false} className="h-16 w-auto" />
            </div>
          </Card>
          <Card className="relative min-h-44">
            <Painting />
          </Card>
        </div>
      </div>
    </div>
  );
}
