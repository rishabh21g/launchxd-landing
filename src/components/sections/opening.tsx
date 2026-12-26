"use client";

import { Volume2, VolumeX } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { Accent, Viewfinder } from "@/components/brand";
import { Command } from "@/components/command";
import { Button } from "@/components/ui/button";
import { still, video } from "@/lib/films";
import { gsap, MOTION, STILL, useGSAP } from "@/lib/gsap";
import { SITE } from "@/lib/site";

/** The viewfinder looks over a painted sky, then closes in and finds the trailer. */
export function Opening() {
  const root = useRef<HTMLElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const [sound, setSound] = useState(false);

  useGSAP(
    () => {
      const film = () => {
        const w = Math.min(window.innerWidth * 0.86, (window.innerHeight - 220) * (16 / 9), 1280);
        const h = (w * 9) / 16;
        return { width: w, height: h, left: (window.innerWidth - w) / 2, top: Math.max(72, (window.innerHeight - h) / 2 - 36) };
      };
      const play = (on: boolean) => {
        const v = player.current;
        if (!v) return;
        if (on) v.play().catch(() => {});
        else v.pause();
      };
      const media = gsap.matchMedia();
      media.add({ motion: MOTION, still: STILL }, (ctx) => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom bottom",
            scrub: ctx.conditions?.motion ? 0.6 : true,
            invalidateOnRefresh: true,
            onUpdate: (self) => play(self.progress > 0.2),
            onLeave: () => play(false),
            onEnterBack: () => play(true),
          },
        });
        const to = { width: () => film().width, height: () => film().height, left: () => film().left, top: () => film().top };
        if (ctx.conditions?.motion) {
          tl.to("[data-frame]", { ...to, duration: 0.6, ease: "power2.inOut" }, 0)
            .to("[data-sky]", { scale: 1.12, duration: 0.6 }, 0)
            .to("[data-words]", { yPercent: -18, duration: 0.3 }, 0);
        } else {
          tl.set("[data-frame]", to, 0.2);
        }
        tl.to("[data-words]", { autoAlpha: 0, duration: 0.22 }, 0.06)
          .to("[data-film]", { autoAlpha: 1, duration: 0.25 }, 0.25)
          .to("[data-night]", { opacity: 1, duration: 0.35 }, 0.28)
          .to("[data-caption]", { autoAlpha: 1, duration: 0.12 }, 0.6)
          .to({}, { duration: 0.28 });
      });
    },
    { scope: root },
  );

  return (
    <section id="opening" ref={root} className="relative h-[230svh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <div data-sky className="absolute inset-0 origin-[50%_60%]">
          <Image src="/twilight.webp" alt="" fill preload sizes="100vw" className="object-cover object-[50%_40%]" />
        </div>
        <div className="absolute inset-0 bg-linear-to-t from-ink from-5% via-ink/25 via-35% to-transparent to-70%" />
        <div className="absolute inset-0 bg-linear-to-r from-ink/70 via-ink/25 via-50% to-transparent to-75%" />
        <div data-night className="absolute inset-0 bg-ink opacity-0" />

        <div data-frame className="absolute top-20 left-[4vw] h-[calc(100svh-10.5rem)] w-[92vw] text-flare">
          <div data-film className="invisible absolute inset-2.5 overflow-hidden rounded-sm bg-black opacity-0">
            <video
              ref={player}
              className="size-full object-cover"
              src={video("launchxd-trailer")}
              poster={still("launchxd-trailer")}
              muted={!sound}
              loop
              playsInline
              preload="none"
              aria-label="The LaunchXd trailer"
            />
          </div>
          <Viewfinder />
          <div data-caption className="invisible absolute inset-x-2.5 top-full mt-3 flex items-center justify-between gap-4 text-sm text-muted-foreground opacity-0">
            <p>Our own trailer, 12 seconds, made with LaunchXd.</p>
            <Button variant="outline" onClick={() => setSound((on) => !on)}>
              {sound ? <Volume2 /> : <VolumeX />}
              {sound ? "Mute" : "Sound on"}
            </Button>
          </div>
        </div>

        <div data-words className="gutter absolute inset-x-0 bottom-36 sm:bottom-32">
          <div className="sm:px-6">
            <h1 className="max-w-[13ch] text-display font-medium">
              The agentic AI video <Accent>studio</Accent> on your Claude
            </h1>
            <p className="mt-6 max-w-[46ch] text-lede text-foreground/85">
              Make launch trailers, edit your own videos and start from posts you love. It runs on the Claude subscription you already have.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Command />
              <a href={SITE.repo} className="text-sm underline decoration-foreground/40 underline-offset-4 hover:decoration-flare">
                See it on GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
