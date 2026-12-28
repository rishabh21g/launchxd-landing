"use client";

import { KeyRound } from "lucide-react";
import type { ReactNode } from "react";
import { Mark } from "@/components/app/parts";
import { AGENTS } from "@/lib/agents";
import { still } from "@/lib/films";
import { today } from "@/lib/release";
import { cn } from "@/lib/utils";
import { at, Bars, type Build, cqw, Stage, Still } from "./finish-parts";
import type { Demos } from "./types";

const COMMANDS = ["/launchxd-studio", "/launchxd-sound", "/full-edit", "/launchxd-inspire", "/launchxd-assets"];
const STEP = 15;
const angle = (i: number) => (i - 2) * STEP;

const fanning: Build = (tl) => {
  const pick = (i: number, last: number, t: number) =>
    tl
      .to("[data-wheel]", { rotation: -angle(i), duration: 0.45, ease: "power3.out" }, t)
      .to(`[data-pill="${last}"]`, { opacity: 0, duration: 0.15 }, t)
      .to(`[data-pill="${i}"]`, { opacity: 1, duration: 0.15 }, t + 0.1);

  tl.set("[data-slash]", { scale: 0.5, opacity: 0 }, 0)
    .set("[data-command]", { rotation: 0, x: 0, opacity: 0 }, 0)
    .set("[data-pill]", { opacity: 0 }, 0)
    .set("[data-caret]", { opacity: 1 }, 0)
    .set("[data-caret]", { opacity: 0 }, 0.35)
    .set("[data-caret]", { opacity: 1 }, 0.6)
    .set("[data-caret]", { opacity: 0 }, 0.9)
    .to("[data-slash]", { scale: 1, opacity: 1, duration: 0.4, ease: "power3.out" }, 0.9)
    .to("[data-command]", { opacity: 1, duration: 0.2 }, 1.3)
    .to("[data-command]", { rotation: angle, duration: 0.8, ease: "power3.out" }, 1.3)
    .to('[data-pill="2"]', { opacity: 1, duration: 0.15 }, 2.1);
  pick(3, 2, 2.8);
  pick(4, 3, 3.4);
  pick(1, 4, 4.1);
  tl.to('[data-command]:not([data-command="1"])', { opacity: 0, duration: 0.25 }, 5)
    .to('[data-command="1"]', { x: cqw(4), duration: 0.35, ease: "power3.out" }, 5)
    .to("[data-command], [data-slash]", { opacity: 0, duration: 0.3 }, 6.3)
    .set("[data-wheel]", { rotation: 0 }, 6.7);
};

/** One typed slash opens like a hand of cards, and a command is picked. */
function Chat() {
  return (
    <Stage build={fanning}>
      <div data-caret className="absolute rounded-full bg-primary opacity-0" style={at(18, 31.25, 1.4, 26)} />
      <div data-slash className="absolute flex items-center justify-center text-[42cqw] leading-none font-medium" style={at(18, 29.5, 26, 42)}>
        /
      </div>
      <div data-wheel className="absolute top-[31.25cqw] left-[20cqw] size-0">
        {COMMANDS.map((command, i) => (
          <div
            key={command}
            data-command={i}
            className="absolute -top-[3.5cqw] left-0 flex h-[7cqw] origin-left items-center pl-[17cqw] font-mono text-[4.3cqw] leading-none whitespace-nowrap"
            style={{ transform: `rotate(${angle(i)}deg)` }}
          >
            <span className="relative px-[2cqw] py-[1.4cqw]">
              {command}
              <span data-pill={i} className={cn("absolute inset-0 flex items-center rounded-full bg-primary px-[2cqw] text-primary-foreground", i !== 2 && "opacity-0")}>
                {command}
              </span>
            </span>
          </div>
        ))}
      </div>
    </Stage>
  );
}

/** Corners inside the computer, clockwise, from its middle. */
const CORNERS = [
  [-26, -12.5],
  [26, -12.5],
  [26, 12.5],
  [-26, 12.5],
];
const OWN: ReactNode[] = [
  <Still key="film" src={still("godraw")} />,
  <Bars key="sound" levels={[30, 70, 100, 50, 80, 35]} className="h-3/5 w-3/5" />,
  <span key="words" className="grid w-3/5 gap-[1cqw]">
    <span className="h-[1cqw] rounded-full bg-current" />
    <span className="h-[1cqw] w-4/5 rounded-full bg-current" />
    <span className="h-[1cqw] w-1/2 rounded-full bg-current" />
  </span>,
  <KeyRound key="key" className="size-[5cqw]" />,
];

const staying: Build = (tl, root) => {
  const things = root.querySelectorAll("[data-thing]");
  for (let turn = 1; turn <= 4; turn++) {
    const t = (turn - 1) * 1.5 + 0.4;
    things.forEach((thing, i) => {
      const [x, y] = CORNERS[(i + turn) % 4];
      tl.to(thing, { x: cqw(x - CORNERS[i][0]), y: cqw(y - CORNERS[i][1]), duration: 0.8, ease: "power3.in" }, t);
    });
    // they reach the wall, and it holds
    tl.to("[data-home]", { scaleX: 1.025, scaleY: 1.02, duration: 0.08, ease: "power2.out" }, t + 0.78)
      .to("[data-home]", { scaleX: 1, scaleY: 1, duration: 0.6, ease: "power3.out" }, t + 0.86);
  }
  tl.to("[data-middle]", { rotation: 360, duration: 0.9, ease: "power3.inOut" }, 4.9);
};

/** Film, sound, words and key go round and round, and never leave the computer. */
function YourAccount() {
  return (
    <Stage build={staying}>
      <svg data-home viewBox="0 0 160 100" className="absolute inset-0 size-full overflow-visible">
        <path
          d="M22 80V16a7 7 0 0 1 7-7h102a7 7 0 0 1 7 7v64h14c0 6-4 10-10 10H18c-6 0-10-4-10-10Z"
          className="fill-background stroke-foreground"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </svg>
      {OWN.map((thing, i) => (
        <div key={i} data-thing className="absolute flex items-center justify-center overflow-hidden rounded-[1.4cqw] border bg-secondary text-secondary-foreground" style={at(50 + CORNERS[i][0], 27.8 + CORNERS[i][1], 15, 10)}>
          {thing}
        </div>
      ))}
      <div data-middle className="bg-background absolute flex items-center justify-center rounded-full" style={at(50, 27.8, 20)}>
        <Mark className="size-[15cqw]" />
      </div>
    </Stage>
  );
}

const CREW = today(AGENTS);

const calling: Build = (tl) => {
  tl.set("[data-agent]", { opacity: 0.45 }, 0);
  CREW.forEach((_, i) => tl.to(`[data-agent="${i}"]`, { opacity: 1, duration: 0.2 }, 0.3 + i * 0.5).to(`[data-agent="${i}"]`, { opacity: 0.45, duration: 0.4 }, 0.9 + i * 0.5));
};

/** The crew by name, each with the command that calls it. */
function AnyAgent() {
  return (
    <Stage build={calling}>
      <div className="absolute inset-x-[7cqw] inset-y-[5cqw] flex flex-col justify-between">
        {CREW.map(({ name, skill }, i) => (
          <div key={skill} data-agent={i} className="flex items-baseline justify-between leading-none">
            <span className="font-serif text-[4.4cqw]">{name}</span>
            <span className="font-mono text-[2.8cqw] text-muted-foreground">/{skill}</span>
          </div>
        ))}
      </div>
    </Stage>
  );
}

export const run: Demos = {
  chat: Chat,
  "your-account": YourAccount,
  "any-agent": AnyAgent,
};
