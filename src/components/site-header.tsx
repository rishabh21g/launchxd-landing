"use client";

import { Coffee, Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { CopyButton } from "@/components/copy-button";
import { Cue } from "@/components/cue/cue";
import { Button } from "@/components/ui/button";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { RELEASED } from "@/lib/release";
import { MOODS, SCENES, SITE, type Mood } from "@/lib/site";
import { useScene } from "@/lib/use-scene";
import { cn } from "@/lib/utils";

/** The logo at the top, then a pill that stays: Cue, what it is doing, and the command. Off the home page, `mood` sets what Cue does. */
export function SiteHeader({ mood: fixed }: { mood?: Mood }) {
  const now = useScene();
  const [away, setAway] = useState(false);
  const word = useRef<HTMLSpanElement>(null);
  const mood = fixed ?? SCENES[now].mood;

  useEffect(() => {
    const trigger = ScrollTrigger.create({ start: () => window.innerHeight * 0.4, end: "max", onToggle: (self) => setAway(self.isActive || self.progress === 1) });
    return () => trigger.kill();
  }, []);

  useEffect(() => {
    const tween = gsap.fromTo(word.current, { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.3, ease: "power3.out" });
    return () => void tween.revert();
  }, [mood]);

  return (
    <>
      <header className="gutter absolute inset-x-0 top-0 z-30 flex h-20 items-center justify-between">
        <Link href="/#opening" aria-label="LaunchXd, home" className="focus-ring -ml-2.5 rounded-md">
          <Image src="/brand/lockup-dark.svg" alt="LaunchXd" width={489} height={148} className="h-13 w-auto" unoptimized />
        </Link>
        <div className="flex items-center gap-4 text-sm sm:gap-6">
          <Link href="/features" className="focus-ring rounded-md hover:underline hover:underline-offset-4">
            Features
          </Link>
          <Link href="/compare" className="focus-ring rounded-md max-sm:hidden hover:underline hover:underline-offset-4">
            Compare
          </Link>
          {RELEASED && (
            <Link href="/#pricing" className="focus-ring rounded-md max-lg:hidden hover:underline hover:underline-offset-4">
              Pricing
            </Link>
          )}
          <Link href="/#films" className="focus-ring rounded-md max-sm:hidden hover:underline hover:underline-offset-4">
            Films
          </Link>
          <a href={SITE.repo} className="focus-ring rounded-md max-sm:hidden hover:underline hover:underline-offset-4">
            GitHub
          </a>
          <div className="flex items-center gap-2">
            <Button variant="ghost" className="max-md:w-9 max-md:rounded-full max-md:px-0 pointer-coarse:max-md:size-11" nativeButton={false} render={<a href={SITE.sponsor} role="link" aria-label="Sponsor" />}>
              <Heart />
              <span className="max-md:hidden">Sponsor</span>
            </Button>
            <Button variant="secondary" className="max-md:w-9 max-md:rounded-full max-md:px-0 pointer-coarse:max-md:size-11" nativeButton={false} render={<a href={SITE.chai} role="link" aria-label="Buy me a chai" />}>
              <Coffee />
              <span className="max-md:hidden">Buy me a chai</span>
            </Button>
          </div>
        </div>
      </header>

      <div
        inert={!away}
        className={cn(
          "ground-ink fixed top-3 left-1/2 z-40 flex -translate-x-1/2 items-center gap-6 rounded-full border py-1.5 pr-2 pl-3 transition-[translate,opacity] duration-500 motion-reduce:transition-none",
          !away && "-translate-y-20 opacity-0",
        )}
      >
        <Link href="/#opening" aria-label="Back to the start" className="flex items-center gap-3 rounded-full text-sm font-medium outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <Cue mood={mood} className="size-8" />
          <span ref={word} className="w-24 whitespace-nowrap">
            {MOODS[mood]}
          </span>
        </Link>
        <CopyButton value={SITE.command} of={SITE.command} label={SITE.command} variant="secondary" className="rounded-full font-mono text-xs" />
      </div>
    </>
  );
}
