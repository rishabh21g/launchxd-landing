"use client";

import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { Heading, LINK } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { FILMS, still, video, type Film } from "@/lib/films";
import { STILL } from "@/lib/gsap";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

const Card = ({ film: { slug, name, kind, seconds, square }, onOpen }: { film: Film; onOpen: () => void }) => (
  <button onClick={onOpen} className="group focus-ring shrink-0 cursor-pointer snap-start rounded-xl text-left">
    <span className={cn("relative block h-[clamp(11rem,24vw,19rem)] overflow-hidden rounded-xl bg-card", square ? "aspect-square" : "aspect-video")}>
      <Image src={still(slug)} alt="" fill sizes="(min-width: 1280px) 34rem, 80vw" className="object-cover" />
      <span className="absolute bottom-3 left-3 grid size-9 place-items-center rounded-full bg-ink text-paper">
        <Play aria-hidden className="size-4 fill-current" />
      </span>
    </span>
    <span className="mt-3 block text-sm font-medium">
      <span className="sr-only">Play </span>
      {name}
    </span>
    <span className="mt-0.5 block text-sm text-muted-foreground">
      {kind}, {seconds} s
    </span>
  </button>
);

/** The films in one row that is swiped, or moved with its two buttons. */
export function Films() {
  const reel = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<Film | null>(null);
  const move = (way: 1 | -1) => reel.current?.scrollBy({ left: way * reel.current.clientWidth * 0.75, behavior: window.matchMedia(STILL).matches ? "auto" : "smooth" });

  return (
    <section id="films" className="section overflow-x-clip">
      <div className="gutter">
        <div className="mx-auto flex max-w-7xl items-end justify-between gap-6">
          <Heading
            title="Made with LaunchXd"
            line={
              <a href={`${SITE.repo}/blob/main/docs/SHOWCASE.md`} className={LINK}>
                How each one was made
              </a>
            }
          />
          <div className="flex gap-1 max-sm:hidden">
            <Button variant="secondary" size="icon" aria-label="Earlier films" onClick={() => move(-1)} className="pointer-coarse:size-11">
              <ChevronLeft />
            </Button>
            <Button variant="secondary" size="icon" aria-label="More films" onClick={() => move(1)} className="pointer-coarse:size-11">
              <ChevronRight />
            </Button>
          </div>
        </div>
      </div>
      {/* the row reaches the edges of the window, and starts under the heading */}
      <div
        ref={reel}
        className="mt-8 flex snap-x scroll-px-[max(clamp(1.25rem,4vw,4rem),calc(50vw-40rem))] gap-5 overflow-x-auto px-[max(clamp(1.25rem,4vw,4rem),calc(50vw-40rem))] py-2 [scrollbar-width:none]"
      >
        {FILMS.map((film) => (
          <Card key={film.slug} film={film} onOpen={() => setOpen(film)} />
        ))}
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
