"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Accent } from "@/components/brand";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { FILMS, still, video, type Film } from "@/lib/films";
import { gsap, useGSAP } from "@/lib/gsap";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

const SIDEWAYS = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";
/** How far the page scrolls for each pixel the reel moves. */
const PACE = 0.6;

function Frame({ film, low, onOpen }: { film: Film; low: boolean; onOpen: () => void }) {
  const player = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const start = () => {
    if (window.matchMedia(SIDEWAYS).matches) player.current?.play().catch(() => {});
  };
  const stop = () => {
    player.current?.pause();
    setPlaying(false);
  };
  return (
    <button
      onClick={onOpen}
      onPointerEnter={start}
      onPointerLeave={stop}
      className={cn("group shrink-0 cursor-pointer snap-center text-left outline-none", low && "lg:self-end")}
    >
      <span
        className={cn(
          "relative block h-[clamp(11rem,46vw,20rem)] overflow-hidden rounded-lg bg-card ring-offset-4 ring-offset-background group-focus-visible:ring-2 group-focus-visible:ring-ring lg:h-[48svh]",
          film.square ? "aspect-square" : "aspect-video",
        )}
      >
        <Image src={still(film.slug)} alt="" fill sizes="(min-width: 1024px) 50vw, 85vw" className="object-cover" />
        <video
          ref={player}
          src={video(film.slug)}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden
          tabIndex={-1}
          onPlaying={() => setPlaying(true)}
          className={cn("absolute inset-0 size-full object-cover transition-opacity duration-300", playing ? "opacity-100" : "opacity-0")}
        />
      </span>
      <span className="mt-3 flex items-baseline gap-3">
        <span className="font-medium">{film.name}</span>
        <span className="text-sm text-muted-foreground">
          {film.kind}, {film.seconds} s
        </span>
      </span>
    </button>
  );
}

/** The films run past sideways as the page scrolls. On small screens they are swiped. */
export function Films() {
  const root = useRef<HTMLElement>(null);
  const reel = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<Film | null>(null);

  useGSAP(
    () => {
      const media = gsap.matchMedia();
      media.add(SIDEWAYS, () => {
        const el = reel.current;
        const section = root.current;
        if (!el || !section) return;
        const far = () => el.scrollWidth - window.innerWidth;
        const size = () => {
          section.style.height = `${far() * PACE + window.innerHeight}px`;
        };
        size();
        gsap.to(el, {
          x: () => -far(),
          ease: "none",
          scrollTrigger: { trigger: section, start: "top top", end: "bottom bottom", scrub: 0.4, invalidateOnRefresh: true, onRefreshInit: size },
        });
        // a film reached with the keyboard is brought into view by scrolling the page, which moves the reel
        const focus = (e: FocusEvent) => {
          const film = e.target as HTMLElement;
          if (!film.matches(":focus-visible")) return;
          if (el.parentElement) el.parentElement.scrollLeft = 0;
          const box = film.getBoundingClientRect();
          if (box.left >= 0 && box.right <= window.innerWidth) return;
          const x = box.left - el.getBoundingClientRect().left;
          window.scrollTo({ top: section.offsetTop + gsap.utils.clamp(0, far(), x - window.innerWidth / 4) * PACE });
        };
        el.addEventListener("focusin", focus);
        return () => {
          el.removeEventListener("focusin", focus);
          section.style.height = "";
        };
      });
    },
    { scope: root },
  );

  return (
    <section id="films" ref={root} className="relative max-lg:py-24">
      <div className="top-0 flex flex-col justify-center overflow-hidden lg:h-svh lg:pb-16 lg:motion-safe:sticky">
        <div
          ref={reel}
          className="gutter flex w-full snap-x gap-6 overflow-x-auto pb-4 [scrollbar-width:none] lg:gap-10 lg:motion-safe:h-[74svh] lg:motion-safe:w-max lg:motion-safe:snap-none lg:motion-safe:overflow-visible"
        >
          <div className="w-[78vw] shrink-0 snap-center self-center lg:w-[34rem] lg:pr-10">
            <h2 className="text-title font-medium">
              Films it has <Accent>made</Accent>
            </h2>
            <p className="mt-6 max-w-[36ch] text-lede text-muted-foreground">Launch films, video edits and a few concepts we made for fun. Open one to play it.</p>
            <a href={`${SITE.repo}/blob/main/docs/SHOWCASE.md`} className="mt-6 inline-block text-sm underline decoration-foreground/40 underline-offset-4 hover:decoration-flare">
              How each one was made
            </a>
          </div>
          {FILMS.map((film, i) => (
            <Frame key={film.slug} film={film} low={i % 2 === 1} onOpen={() => setOpen(film)} />
          ))}
        </div>
      </div>

      <Dialog open={!!open} onOpenChange={(on) => !on && setOpen(null)}>
        <DialogContent className={open?.square ? "sm:max-w-[min(38rem,80svh)]" : "sm:max-w-[min(72rem,120svh)]"}>
          {open && (
            <>
              <DialogTitle>{open.name}</DialogTitle>
              <video src={video(open.slug)} poster={still(open.slug)} controls autoPlay playsInline className={cn("w-full rounded-md bg-black", open.square ? "aspect-square" : "aspect-video")} />
              <DialogDescription>
                {open.kind}, {open.seconds} seconds.{" "}
                <a href={open.link} target="_blank" rel="noreferrer">
                  Watch the full version
                </a>
              </DialogDescription>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
