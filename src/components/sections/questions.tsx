"use client";

import { useEffect, useState } from "react";
import { Accent } from "@/components/brand";
import { Cue } from "@/components/cue/cue";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { QUESTIONS } from "@/lib/questions";
import { SITE } from "@/lib/site";

/** The questions. Cue is curious beside them, and listens for a moment when one is opened. */
export function Questions() {
  const [heard, setHeard] = useState(0);

  useEffect(() => {
    if (!heard) return;
    const timer = setTimeout(() => setHeard(0), 1800);
    return () => clearTimeout(timer);
  }, [heard]);

  return (
    <section id="questions" className="ground-ink gutter py-28 sm:py-40">
      <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.7fr)]">
        <div className="flex items-end justify-between gap-6 lg:sticky lg:top-24 lg:flex-col lg:items-start lg:gap-12 lg:self-start">
          <div>
            <h2 className="text-title font-medium">
              Before you <Accent>roll</Accent>
            </h2>
            <p className="mt-6 text-muted-foreground">
              Something else?{" "}
              <a href={`${SITE.repo}/issues`} className="text-foreground underline decoration-foreground/40 underline-offset-4 hover:decoration-flare">
                Ask on GitHub
              </a>
            </p>
          </div>
          <Cue mood={heard ? "listening" : "curious"} className="size-28 shrink-0 sm:size-40 lg:size-[min(20rem,36svh)]" />
        </div>
        <Accordion onValueChange={(open) => open.length > 0 && setHeard((n) => n + 1)}>
          {QUESTIONS.map(({ ask, tell }) => (
            <AccordionItem key={ask}>
              <AccordionTrigger>
                <span className="py-1 pr-6 text-xl leading-tight font-semibold tracking-[-0.02em] text-balance sm:py-2 sm:text-3xl">{ask}</span>
              </AccordionTrigger>
              <AccordionContent>
                <p className="max-w-[62ch] pb-4 text-lede">{tell}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
