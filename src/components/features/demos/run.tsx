"use client";

import { KeyRound } from "lucide-react";
import type { ReactNode } from "react";
import { Cue } from "@/components/cue/cue";
import { still } from "@/lib/films";
import { cn } from "@/lib/utils";
import { at, Bars, type Build, cqw, Stage, Still } from "./finish-parts";
import type { Demos } from "./types";

const COMMANDS = ["/launchxd-studio", "/launchxd-sound", "/full-edit", "/launchxd-inspire", "/launchxd-assets"];
const STEP = 15;
const angle = (i: number) => (i - 2) * STEP;

const fanning: Build = (tl) => {
  const pick = (i: number, last: number, t: number) =>
    tl
      .to("[data-wheel]", { rotation: -angle(i), duration: 0.45, ease: "back.out(1.6)" }, t)
      .to(`[data-pill="${last}"]`, { opacity: 0, duration: 0.15 }, t)
      .to(`[data-pill="${i}"]`, { opacity: 1, duration: 0.15 }, t + 0.1);

  tl.set("[data-slash]", { scale: 0.5, opacity: 0 }, 0)
    .set("[data-command]", { rotation: 0, x: 0, opacity: 0 }, 0)
    .set("[data-pill]", { opacity: 0 }, 0)
    .set("[data-caret]", { opacity: 1 }, 0)
    .set("[data-caret]", { opacity: 0 }, 0.35)
    .set("[data-caret]", { opacity: 1 }, 0.6)
    .set("[data-caret]", { opacity: 0 }, 0.9)
    .to("[data-slash]", { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(2.5)" }, 0.9)
    .to("[data-command]", { opacity: 1, duration: 0.2 }, 1.3)
    .to("[data-command]", { rotation: angle, duration: 0.8, ease: "back.out(1.7)" }, 1.3)
    .to('[data-pill="2"]', { opacity: 1, duration: 0.15 }, 2.1);
  pick(3, 2, 2.8);
  pick(4, 3, 3.4);
  pick(1, 4, 4.1);
  tl.to('[data-command]:not([data-command="1"])', { opacity: 0, duration: 0.25 }, 5)
    .to('[data-command="1"]', { x: cqw(4), duration: 0.35, ease: "back.out(3)" }, 5)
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
      .to("[data-home]", { scaleX: 1, scaleY: 1, duration: 0.6, ease: "elastic.out(1, 0.35)" }, t + 0.86);
  }
  tl.to("[data-middle]", { rotation: 360, duration: 0.9, ease: "back.inOut(1.4)" }, 4.9);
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
      <div data-middle className="ground-ink absolute flex items-center justify-center rounded-full" style={at(50, 27.8, 20)}>
        <Cue mood="rolling" brackets={false} className="size-[17cqw]" />
      </div>
    </Stage>
  );
}

/** Eight workers, and what each leaves on its piece of the film. */
const WORKERS: { shape: ReactNode; leaves: ReactNode }[] = [
  { shape: <circle cx="12" cy="12" r="11" />, leaves: <span className="grid size-3/5 grid-cols-2 gap-[0.8cqw] *:rounded-[0.4cqw] *:border-2 *:border-paper"><i /><i /><i /><i /></span> },
  { shape: <path d="M12 0 24 12 12 24 0 12Z" />, leaves: <Still src="/twilight.webp" /> },
  { shape: <path d="M3 1 23 12 3 23Z" />, leaves: <Still src={still("skydive")} /> },
  { shape: <path d="M0 18a12 12 0 0 1 24 0Z" />, leaves: <Still src={still("deepline")} className="object-top" /> },
  { shape: <path d="M2 2h20v20H2Z" />, leaves: <Bars levels={[30, 65, 100, 55, 80, 25]} className="h-3/5 w-3/5 text-flare" /> },
  { shape: <path d="M8 0h8v8h8v8h-8v8H8v-8H0V8h8Z" />, leaves: <span className="font-heading font-medium text-[6cqw] leading-none">Aa</span> },
  { shape: <path d="M12 0 24 9 19 24H5L0 9Z" />, leaves: <span className="grid size-full grid-cols-3"><i className="bg-flare" /><i className="bg-paper" /><i className="bg-ink" /></span> },
  { shape: <path d="M0 5h24v14H0Z" />, leaves: <Still src={still("homy")} /> },
];
const place = (i: number) => 9.6 + i * 11.54;
/** Odd ones work from below. */
const side = (i: number) => (i % 2 ? -1 : 1);

const working: Build = (tl) => {
  tl.set("[data-leaves]", { opacity: 0, scale: 0.4 }, 0).set("[data-head]", { x: cqw(0), opacity: 0 }, 0);
  // not in order: they work at the same time
  [2, 0, 6, 4, 1, 7, 5, 3].forEach((i, turn) => {
    const t = 0.3 + turn * 0.34;
    const worker = `[data-worker="${i}"]`;
    tl.to(worker, { y: cqw(side(i) * -2), duration: 0.2, ease: "power2.out" }, t)
      .to(worker, { y: cqw(side(i) * 4), duration: 0.14, ease: "power3.in" }, t + 0.2)
      .to(`[data-leaves="${i}"]`, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(2)" }, t + 0.34)
      .to(worker, { y: cqw(0), duration: 0.5, ease: "back.out(2)" }, t + 0.36)
      // and each turns as the finished film plays past
      .to(worker, { rotation: 360, duration: 0.7, ease: "back.out(1.4)" }, 3.9 + i * 0.2);
  });
  tl.to("[data-head]", { opacity: 1, duration: 0.15 }, 3.7)
    .to("[data-head]", { x: cqw(91), duration: 1.9, ease: "none" }, 3.75)
    .to("[data-head]", { opacity: 0, duration: 0.2 }, 5.65)
    .to("[data-leaves]", { opacity: 0, scale: 0.4, duration: 0.35, stagger: 0.04 }, 6.4)
    .to({}, { duration: 0.2 });
};

/** Eight shapes come down on one strip of film, and each leaves its part. */
function AnyAgent() {
  return (
    <Stage build={working}>
      <div className="ground-ink absolute rounded-[2cqw] border" style={at(50, 31.25, 94, 22)} />
      {WORKERS.map(({ shape, leaves }, i) => (
        <div key={i}>
          <div className="absolute overflow-hidden rounded-[1cqw] bg-paper/15 text-paper" style={at(place(i), 31.25, 10.6, 17)}>
            <div data-leaves={i} className="absolute inset-0 flex items-center justify-center">
              {leaves}
            </div>
          </div>
          <svg data-worker={i} viewBox="0 0 24 24" className={cn("absolute", i % 3 ? "fill-foreground" : "fill-primary")} style={at(place(i), 31.25 - side(i) * 21, 9)}>
            {shape}
          </svg>
        </div>
      ))}
      <div data-head className="absolute rounded-full bg-flare opacity-0" style={at(4.5, 31.25, 0.9, 26)} />
    </Stage>
  );
}

export const run: Demos = {
  chat: Chat,
  "your-account": YourAccount,
  "any-agent": AnyAgent,
};
