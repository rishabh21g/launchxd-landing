import type { CSSProperties, ReactNode } from "react";

/*
 * The pictures on the cards a shared link shows: one made-up launch, of a lamp that dims itself, as a film, a thumbnail,
 * a post and a calendar. Drawn here, so nothing in them belongs to anybody else. Sizes are in pixels of a 1200 x 630 card.
 */

export const INK = "#141414";
export const PAPER = "#fcfdfe";
export const FLARE = "#ff5b2e";
export const QUIET = "#a3abb1";
const PANEL = "#1c2125";
const LINE = "#333b41";
const GLOW = "#ffe2c9";

export const uri = (svg: string | Buffer) => `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;

type Colours = { wall: string; table: string; light: string; shade: string; metal: string };
const NIGHT: Colours = { wall: "#262c31", table: "#14181b", light: GLOW, shade: FLARE, metal: PAPER };
const DAY: Colours = { wall: "#f1e4d8", table: "#dccabb", light: "#fff8f0", shade: FLARE, metal: INK };
const POP: Colours = { wall: FLARE, table: FLARE, light: GLOW, shade: INK, metal: INK };

/** The lamp on its table, in a box of w by h. `x` is where it stands and `s` how large it is. */
function lamp({ wall, table, light, shade, metal }: Colours, w: number, h: number, x: number, s: number) {
  const floor = h * 0.86;
  return uri(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="${wall}"/><rect y="${floor}" width="${w}" height="${h - floor}" fill="${table}"/><g transform="translate(${x} ${floor}) scale(${s})"><path d="M-50-112H50L96 0H-96Z" fill="${light}"/><ellipse rx="96" ry="9" fill="${light}"/><path d="M0-112V-6" stroke="${metal}" stroke-width="7"/><path d="M-34 0a34 11 0 0 1 68 0Z" fill="${metal}"/><path d="M-62-110a62 62 0 0 1 124 0Z" fill="${shade}"/><circle cy="-176" r="6" fill="${metal}"/></g></svg>`);
}

/* eslint-disable @next/next/no-img-element -- next/og draws plain <img>, there is no page to optimise */

const card: CSSProperties = { display: "flex", flexDirection: "column", overflow: "hidden", borderRadius: 18, boxShadow: "0 24px 60px rgba(0,0,0,0.55)" };

/** A film, playing, with its timeline under it. */
export function FilmArt() {
  const clips = [96, 138, 74, 112];
  return (
    <div style={{ ...card, width: 500, background: PANEL, border: `2px solid ${LINE}` }}>
      <div style={{ display: "flex", position: "relative", width: 496, height: 272 }}>
        <img src={lamp(NIGHT, 496, 272, 336, 1.12)} alt="" width={496} height={272} />
        <div style={{ position: "absolute", left: 28, top: 74, display: "flex", flexDirection: "column", fontFamily: "Instrument", fontSize: 52, lineHeight: 1.02, letterSpacing: "-0.035em", color: PAPER }}>
          <span>It dims</span>
          <span>itself.</span>
        </div>
      </div>
      <div style={{ display: "flex", position: "relative", gap: 5, padding: "14px 14px 16px" }}>
        {clips.map((width, i) => (
          <div key={i} style={{ width: width * 1.075, height: 34, borderRadius: 7, background: i === 1 ? "#5a656d" : "#3b454c" }} />
        ))}
        <div style={{ position: "absolute", left: 206, top: 6, width: 4, height: 50, borderRadius: 2, background: FLARE }} />
      </div>
    </div>
  );
}

/** A thumbnail: few words, as large as they go. */
export function ThumbnailArt() {
  return (
    <div style={{ ...card, position: "relative", width: 400, height: 225, background: FLARE }}>
      <img src={lamp(POP, 400, 225, 306, 0.98)} alt="" width={400} height={225} />
      <div style={{ position: "absolute", left: 24, top: 24, display: "flex", flexDirection: "column", fontFamily: "Instrument", fontSize: 68, lineHeight: 0.96, letterSpacing: "-0.05em", color: INK }}>
        <span>Too</span>
        <span>bright?</span>
      </div>
    </div>
  );
}

/** A post, as it looks in a feed. */
export function PostArt() {
  return (
    <div style={{ ...card, width: 268, background: PAPER, color: INK, padding: 16 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ display: "flex", width: 40, height: 40, borderRadius: 20, overflow: "hidden" }}>
          <img src={lamp(POP, 40, 40, 20, 0.17)} alt="" width={40} height={40} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          <span style={{ fontSize: 19, lineHeight: 1 }}>Dusk Lamps</span>
          <div style={{ width: 62, height: 7, borderRadius: 4, background: "#c9ced2" }} />
        </div>
      </div>
      <span style={{ marginTop: 13, fontSize: 21, lineHeight: 1.22, letterSpacing: "-0.01em" }}>Your lamp should know when you are tired.</span>
      <img src={lamp(DAY, 236, 210, 118, 0.92)} alt="" width={236} height={210} style={{ marginTop: 13, borderRadius: 10 }} />
    </div>
  );
}

/** A month with what goes out on which day. The first of it is a Friday. */
export function CalendarArt() {
  const planned: Record<number, Colours> = { 5: POP, 7: DAY, 11: DAY, 13: NIGHT, 14: POP, 19: NIGHT, 21: DAY, 26: POP, 28: NIGHT };
  return (
    <div style={{ ...card, width: 372, background: PANEL, border: `2px solid ${LINE}`, color: PAPER, padding: "18px 18px 20px" }}>
      <span style={{ fontFamily: "Instrument", fontSize: 30, lineHeight: 1, letterSpacing: "-0.03em" }}>January</span>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginTop: 16 }}>
        {Array.from({ length: 35 }, (_, i) => {
          const day = i - 3;
          const real = day >= 1 && day <= 31;
          return (
            <div key={i} style={{ display: "flex", position: "relative", width: 43, height: 46, borderRadius: 8, overflow: "hidden", background: real ? "#2a3136" : "transparent" }}>
              {planned[day] ? (
                <img src={lamp(planned[day], 43, 46, 21.5, 0.2)} alt="" width={43} height={46} />
              ) : (
                real && <span style={{ padding: "6px 7px", fontSize: 14, lineHeight: 1, color: QUIET }}>{day}</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Puts a picture on the card, turned and scaled round its own middle. */
export function At({ x, y, turn = 0, scale = 1, children }: { x: number; y: number; turn?: number; scale?: number; children: ReactNode }) {
  return <div style={{ position: "absolute", left: x, top: y, display: "flex", transform: `rotate(${turn}deg) scale(${scale})` }}>{children}</div>;
}
