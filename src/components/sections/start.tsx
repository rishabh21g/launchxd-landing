import { LINK } from "@/components/brand";
import { Command } from "@/components/command";
import { SITE } from "@/lib/site";

const NEEDS = [
  { name: "Node.js 22 or later", href: "https://nodejs.org" },
  { name: "FFmpeg", href: "https://ffmpeg.org" },
  { name: "Claude Code, signed in", href: "https://claude.com/claude-code" },
];

/** The last call: the same command, and what it needs. */
export function Start() {
  return (
    <section id="start" className="gutter section">
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <h2 className="font-serif text-display">Your next launch is one line away</h2>
        <p className="mt-5 max-w-[48ch] text-lede text-balance text-muted-foreground">Free and open source. Your own Claude plan does the work.</p>
        <Command className="mt-9" />
        <p className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
          <span>You need</span>
          {NEEDS.map((need) => (
            <a key={need.name} href={need.href} className={LINK}>
              {need.name}
            </a>
          ))}
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          For the Mac app, run <code className="font-mono text-foreground">{SITE.macCommand}</code>
        </p>
      </div>
    </section>
  );
}
