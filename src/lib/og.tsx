import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { RELEASED } from "./release";
import { At, CalendarArt, FilmArt, INK, PAPER, PostArt, QUIET, ThumbnailArt, uri } from "./og-art";

export const OG = { size: { width: 1200, height: 630 }, contentType: "image/png" };

// read once, while building. Not with a top-level await: `next dev` reads `OG` before that is done.
const [heading, sans, lockup] = [
  readFileSync(join(process.cwd(), "assets/fonts/InstrumentSans-Medium.ttf")),
  readFileSync(join(process.cwd(), "assets/fonts/SchibstedGrotesk-Medium.ttf")),
  readFileSync(join(process.cwd(), "public/brand/lockup-dark.svg")),
];

/** What stands at the right: everything as a fan, or one part of it, large. */
const ART = {
  fan: (
    <>
      <At x={904} y={24} turn={6}><PostArt /></At>
      <At x={524} y={70} turn={-7} scale={0.92}><ThumbnailArt /></At>
      <At x={RELEASED ? 536 : 610} y={RELEASED ? 274 : 262} turn={-2} scale={RELEASED ? 0.9 : 1.06}><FilmArt /></At>
      {RELEASED && <At x={922} y={276} turn={5} scale={0.96}><CalendarArt /></At>}
    </>
  ),
  film: <At x={644} y={150} turn={-3} scale={1.1}><FilmArt /></At>,
  thumbnail: <At x={716} y={202} turn={-4} scale={1.24}><ThumbnailArt /></At>,
  post: <At x={806} y={108} turn={4} scale={1.24}><PostArt /></At>,
  calendar: <At x={750} y={142} turn={4} scale={1.16}><CalendarArt /></At>,
};
export type Art = keyof typeof ART;

/** The card a shared link shows: the name, a claim, a line under it, and a picture of what LaunchXd makes. */
export function ogImage({ title, line, art = "fan" }: { title: string; line?: string; art?: Art }) {
  const size = title.length > 34 ? 62 : title.length > 22 ? 78 : 92;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", overflow: "hidden", background: INK, color: PAPER, fontFamily: "Schibsted" }}>
        {ART[art]}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 540, height: "100%", padding: "40px 0 58px 60px" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={uri(lockup)} alt="" width={298} height={90} style={{ marginLeft: -15 }} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "Instrument", fontSize: size, lineHeight: 1, letterSpacing: "-0.045em" }}>{title}</span>
            {line && <span style={{ marginTop: 26, width: 440, fontSize: 28, lineHeight: 1.32, color: QUIET }}>{line}</span>}
          </div>
        </div>
      </div>
    ),
    {
      ...OG.size,
      fonts: [
        { name: "Instrument", data: heading, weight: 500, style: "normal" },
        { name: "Schibsted", data: sans, weight: 500, style: "normal" },
      ],
    },
  );
}
