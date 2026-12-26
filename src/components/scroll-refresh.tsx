"use client";

import { useEffect } from "react";
import { ScrollTrigger } from "@/lib/gsap";

/** Measures every scroll scene again when the page changes height: fonts arriving, an answer opening, a new route. */
export function ScrollRefresh() {
  useEffect(() => {
    let height = 0;
    let timer: ReturnType<typeof setTimeout>;
    const watch = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const now = document.body.offsetHeight;
        if (now === height) return;
        height = now;
        ScrollTrigger.refresh(true); // waits for the scrolling to stop
      }, 150);
    });
    watch.observe(document.body);
    return () => {
      clearTimeout(timer);
      watch.disconnect();
    };
  }, []);
  return null;
}
