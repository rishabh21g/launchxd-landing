import { Accent } from "@/components/brand";
import { Command } from "@/components/command";
import { ImageTrail } from "@/components/ui/image-trail";
import { FILMS, still } from "@/lib/films";

const STILLS = FILMS.filter((f) => !f.square).map((f) => still(f.slug));
const NEEDS = [
  { name: "Node.js 22 or later", href: "https://nodejs.org" },
  { name: "FFmpeg", href: "https://ffmpeg.org" },
  { name: "Claude Code, signed in", href: "https://claude.com/claude-code" },
];

/** The command, on flare. Film stills follow the pointer across it. */
export function Start() {
  return (
    <section id="start" className="bg-flare text-ink">
      <ImageTrail
        images={STILLS}
        threshold={140}
        maxItems={6}
        rotationRange={16}
        overlayClassName="z-0 [mask-image:linear-gradient(to_right,transparent_58%,black_68%)] motion-reduce:hidden pointer-coarse:hidden"
        imageClassName="aspect-video w-64 shadow-none"
      >
        <div className="gutter pointer-events-none relative z-10 mx-auto flex min-h-[92svh] max-w-7xl flex-col justify-center py-32">
          <h2 className="max-w-[12ch] text-display font-medium">
            Your next launch is one <Accent>line</Accent> away
          </h2>
          <Command size="lg" className="pointer-events-auto mt-12 self-start border-transparent bg-ink" />
          <p className="mt-8 max-w-[56ch] text-lede">
            It installs the agents and opens the studio in your browser. LaunchXd is free and open source; your own Claude plan does the work.
          </p>
          <p className="pointer-events-auto mt-4 flex flex-wrap gap-x-5 gap-y-1 self-start text-base">
            <span>You need</span>
            {NEEDS.map((need) => (
              <a key={need.name} href={need.href} className="underline underline-offset-4 hover:decoration-2">
                {need.name}
              </a>
            ))}
          </p>
        </div>
      </ImageTrail>
    </section>
  );
}
