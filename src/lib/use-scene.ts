"use client";

import { useEffect, useState } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import { SCENES } from "@/lib/site";

/** The scene on screen: the last one whose top has passed the middle of the window. */
export function useScene() {
  const [now, setNow] = useState(0);
  useEffect(() => {
    let tops: number[] = [];
    const read = () => setNow(Math.max(0, tops.findLastIndex((top) => window.scrollY + window.innerHeight / 2 >= top)));
    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onRefresh: () => {
        tops = SCENES.map(({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) + window.scrollY);
        read();
      },
      onUpdate: read,
    });
    return () => trigger.kill();
  }, []);
  return now;
}
