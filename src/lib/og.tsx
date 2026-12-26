import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";

const INK = "#0d1012";
const PAPER = "#fcfdfe";
const FLARE = "#ff5b2e";

export const OG = { size: { width: 1200, height: 630 }, contentType: "image/png" };

// read once, while building. Not with a top-level await: `next dev` reads `OG` before that is done.
const [sans, serif, lockup] = [
  readFileSync(join(process.cwd(), "assets/fonts/SchibstedGrotesk-Medium.ttf")),
  readFileSync(join(process.cwd(), "assets/fonts/SourceSerif4-Italic.ttf")),
  readFileSync(join(process.cwd(), "public/brand/lockup-dark.svg")),
];

/** Cue, drawn still. The pose is the one it has when it shows something. */
const CUE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><g fill="none" stroke="${PAPER}" stroke-width="7" stroke-linecap="round"><path d="M8 30V14a6 6 0 0 1 6-6h16"/><path d="M90 8h16a6 6 0 0 1 6 6v16"/><path d="M112 90v16a6 6 0 0 1-6 6H90"/><path d="M30 112H14a6 6 0 0 1-6-6V90"/></g><g transform="rotate(-8 56 60)"><path d="M40 37 85 60 40 83Z" fill="${FLARE}" stroke="${FLARE}" stroke-width="24" stroke-linejoin="round"/><ellipse cx="48" cy="58" rx="4.5" ry="10" fill="${INK}"/><ellipse cx="66" cy="58" rx="4.5" ry="10" fill="${INK}"/></g></svg>`;
const uri = (svg: string | Buffer) => `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;

/** The card a shared link shows: a heading whose last word is in the italic, a line, and Cue. */
export function ogImage({ title, line, chips = [] }: { title: string; line?: string; chips?: string[] }) {
  const words = title.split(" ");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "44px 64px 60px", background: INK, color: PAPER, fontFamily: "Schibsted" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={uri(lockup)} alt="" width={298} height={90} style={{ marginLeft: -20 }} />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", flexDirection: "column", width: 730 }}>
            <div style={{ display: "flex", flexWrap: "wrap", fontSize: title.length > 30 ? 80 : 96, lineHeight: 1.04, letterSpacing: "-0.035em" }}>
              {words.map((word, i) => (
                <span key={i} style={{ marginRight: "0.24em", ...(i === words.length - 1 && { fontFamily: "Serif", fontStyle: "italic" }) }}>
                  {word}
                </span>
              ))}
            </div>
            {line && <div style={{ display: "flex", marginTop: 24, fontSize: 32, lineHeight: 1.35, color: "#a3abb1" }}>{line}</div>}
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={uri(CUE)} alt="" width={270} height={270} />
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          {chips.map((chip) => (
            <span key={chip} style={{ padding: "10px 24px 12px", borderRadius: 99, background: FLARE, color: INK, fontSize: 28 }}>
              {chip}
            </span>
          ))}
        </div>
      </div>
    ),
    {
      ...OG.size,
      fonts: [
        { name: "Schibsted", data: sans, weight: 500, style: "normal" },
        { name: "Serif", data: serif, weight: 400, style: "italic" },
      ],
    },
  );
}
