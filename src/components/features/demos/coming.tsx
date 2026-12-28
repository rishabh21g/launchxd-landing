"use client";

import { AppWindow, type View } from "@/components/app/window";
import { type Build, cqw, Stage } from "./finish-parts";
import type { Demos } from "./types";

/** A page of the app, filling the frame. */
const page = (view: View) =>
  function AppPage() {
    return <AppWindow view={view} small={600} className="absolute inset-0" />;
  };

const DEPTH = 9;
/** The faces of a small parcel, and the light on each. */
const FACES = [
  { turn: "", tone: "bg-[#e9e4da]" },
  { turn: "rotateY(180deg)", tone: "bg-[#c9c2b4]" },
  { turn: "rotateY(90deg)", tone: "bg-[#b5ad9d]" },
  { turn: "rotateY(-90deg)", tone: "bg-[#d8d1c4]" },
  { turn: "rotateX(90deg)", tone: "bg-[#f6f2ea]" },
  { turn: "rotateX(-90deg)", tone: "bg-[#8d8678]" },
];

const turning: Build = (tl) => {
  tl.fromTo("[data-model]", { rotationX: -24, rotationY: -40 }, { rotationX: -14, rotationY: 140, duration: 3, ease: "power1.inOut" }, 0)
    .fromTo("[data-page]", { y: cqw(0) }, { y: cqw(-24), duration: 3, ease: "power1.inOut" }, 0)
    .fromTo("[data-scroll]", { y: cqw(0) }, { y: cqw(26), duration: 3, ease: "power1.inOut" }, 0)
    .to("[data-model]", { rotationX: -24, rotationY: -40, duration: 3, ease: "power1.inOut" }, 3.6)
    .to("[data-page]", { y: cqw(0), duration: 3, ease: "power1.inOut" }, 3.6)
    .to("[data-scroll]", { y: cqw(0), duration: 3, ease: "power1.inOut" }, 3.6)
    .to({}, { duration: 0.6 });
};

/** A web page scrolls, and the product on it turns. */
function WebPages() {
  return (
    <Stage build={turning}>
      <div className="absolute inset-x-[8cqw] top-[7cqw] bottom-0 overflow-hidden rounded-t-[1.6cqw] border border-b-0 bg-elevated">
        <div data-page className="absolute inset-x-[6cqw] top-[8cqw]">
          <p className="font-serif text-[7cqw] leading-[1.05] tracking-[-0.02em]">
            Packed
            <br />
            by hand.
          </p>
          {[24, 20, 22].map((width) => (
            <span key={width} className="mt-[2cqw] block h-[1.2cqw] rounded-full bg-fill-press" style={{ width: cqw(width) }} />
          ))}
          <p className="mt-[14cqw] font-serif text-[7cqw] leading-[1.05] tracking-[-0.02em]">
            Opened
            <br />
            in one pull.
          </p>
        </div>
        <span data-scroll className="absolute top-[2cqw] right-[1.2cqw] h-[14cqw] w-[0.8cqw] rounded-full bg-fill-press" />
      </div>
      <div className="absolute top-[34cqw] left-[68cqw] [perspective:90cqw]">
        <div data-model className="[transform-style:preserve-3d]" style={{ transform: "rotateX(-20deg) rotateY(-32deg)" }}>
          {FACES.map(({ turn, tone }) => (
            <span key={turn} className={`absolute ${tone}`} style={{ width: cqw(DEPTH * 2), height: cqw(DEPTH * 2), left: cqw(-DEPTH), top: cqw(-DEPTH), transform: `${turn} translateZ(${cqw(DEPTH)})` }}>
              <span className="absolute inset-y-0 left-[42%] w-[16%] bg-ink/15" />
            </span>
          ))}
        </div>
      </div>
    </Stage>
  );
}

/** These stand still, so there is nothing to pause. */
export const pages: Demos = {
  workspaces: page("workspace"),
  "creators-and-trends": page("creators"),
  patterns: page("pattern"),
  "ideas-from-patterns": page("ideas"),
  calendar: page("calendar"),
  "library-and-sounds": page("library"),
};

export const soon: Demos = { ...pages, "3d-web-pages": WebPages };
