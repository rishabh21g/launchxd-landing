"use client";

import { useEffect, useRef, useState } from "react";
import { Heading, WINDOW } from "@/components/brand";
import { Editor } from "@/components/editor/editor";
import { LENGTH, STEPS_AT } from "@/components/editor/moment";
import { useMoment } from "@/components/editor/play";
import { Preview } from "@/components/preview";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const STEPS = [
  { title: "Say what you want", text: "Describe it in the chat, the way you would tell a friend." },
  { title: "Show it a post you like", text: "Its pace and look carry over, never its frames." },
  { title: "Click anything to change it", text: "Pick it in the film, and type what should be different." },
];
const span = (step: number) => [STEPS_AT[step], STEPS_AT[step + 1] ?? LENGTH];

/** Three steps beside the editor. A step plays once, when it is chosen or first seen, and then rests. */
export function Making() {
  const root = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const watch = new IntersectionObserver(([entry]) => entry.isIntersecting && setSeen(true), { rootMargin: "-35% 0px" });
    if (root.current) watch.observe(root.current);
    return () => watch.disconnect();
  }, []);

  const [from, to] = span(step);
  const now = useMoment({ from, to, playing: seen });
  // a phone shows one panel at a time: the film, once there is something new in it
  const film = step === 0 ? now.brief === "done" : step === 1 ? now.restyle !== "none" : true;

  return (
    <section id="making" ref={root} className="gutter section">
      <div className="mx-auto max-w-7xl">
        <Heading title="Ask for it, and watch it get made" />
        <Tabs value={step} onValueChange={(value) => setStep(Number(value))} orientation="vertical" className="mt-10 gap-8 lg:mt-14 lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-10">
          <TabsList aria-label="Steps" className="w-full flex-col items-stretch gap-1 lg:self-start">
            {STEPS.map(({ title, text }, i) => (
              <TabsTrigger key={title} value={i} className="group h-auto flex-col items-start justify-start gap-1 px-4 py-3 text-left whitespace-normal pointer-coarse:h-auto">
                <span className="text-base">{title}</span>
                <span className="text-sm leading-5 font-normal text-muted-foreground">{text}</span>
              </TabsTrigger>
            ))}
          </TabsList>
          <TabsContent value={step}>
            <p className="sr-only">The LaunchXd editor: the chat on the left, the film on the right. {STEPS[step].text}</p>
            <Editor now={now} side={film ? "film" : "chat"} className={WINDOW} />
            <Preview />
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
