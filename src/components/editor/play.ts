"use client";

import { useEffect, useState } from "react";
import { STILL } from "@/lib/gsap";
import { momentAt, same } from "./moment";

/** Plays the scene from one second to another, once, as soon as it is `playing`. Without motion it is at its end at once. */
export function useMoment({ from, to, playing }: { from: number; to: number; playing: boolean }) {
  const [now, setNow] = useState(() => momentAt(from));

  useEffect(() => {
    if (!playing) return;
    const still = window.matchMedia(STILL).matches;
    let begun = 0;
    let frame = 0;
    const play = (time: number) => {
      begun ||= time;
      const t = still ? to : Math.min(to, from + (time - begun) / 1000);
      const next = momentAt(t);
      setNow((was) => (same(was, next) ? was : next));
      if (t < to) frame = requestAnimationFrame(play);
    };
    frame = requestAnimationFrame(play);
    return () => cancelAnimationFrame(frame);
  }, [from, to, playing]);

  return now;
}
