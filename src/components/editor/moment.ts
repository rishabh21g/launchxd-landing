/** What the editor shows at one moment of the scene. All of it follows from the scroll, so it plays both ways. */
export type Moment = {
  /** what is typed in the chat's box, and whether a post's link is added to it */
  draft: string;
  link: boolean;
  /** how far each of the two requests is */
  brief: Phase;
  restyle: Phase;
  /** how much of the film has taken on the post's look, 0 to 1 */
  look: number;
  frame: number;
  playing: boolean;
  /** the headline is picked, and what is typed about it */
  picked: boolean;
  ask: string;
  /** where the light is on a working line, and on the edge of the ask box */
  sweep: number;
  beam: number;
};
export type Phase = "none" | "working" | "done";

export const BRIEF = "Make a 20-second launch film for our tab manager. Open on the problem.";
export const RESTYLE = "Give it the look of this post.";
export const POST = "x.com/a-post-you-like";
const ASK = "Set this in an italic serif";

export const FPS = 30;
export const FRAMES = 20 * FPS;
/** The frame the film rests on: all three words are in. */
export const REST = 88;

/** The scene's length in timeline seconds, and when each of its three steps begins. */
export const LENGTH = 7.8;
export const STEPS_AT = [0, 2.3, 4.6];
/** When the camera leaves the chat for the film. */
export const TO_FILM = 3.45;

const span = (t: number, from: number, to: number) => Math.min(1, Math.max(0, (t - from) / (to - from)));
const typed = (text: string, share: number) => text.slice(0, Math.round(text.length * share));
const phase = (t: number, sent: number, done: number): Phase => (t < sent ? "none" : t < done ? "working" : "done");

export function momentAt(t: number): Moment {
  const brief = phase(t, 1, 1.7);
  const restyle = phase(t, 3.3, 4.2);
  const picked = t >= 6.6;
  return {
    draft: brief === "none" ? typed(BRIEF, span(t, 0.05, 0.9)) : restyle === "none" ? typed(RESTYLE, span(t, 2.75, 3.15)) : "",
    link: t >= 2.6 && restyle === "none",
    brief,
    restyle,
    look: span(t, 3.9, 4.35),
    frame: REST * (t < 4.9 ? span(t, 1.7, 2.3) : span(t, 5.2, 6.45)),
    playing: (t > 1.7 && t < 2.3) || (t > 5.2 && t < 6.45),
    picked,
    ask: typed(ASK, span(t, 6.75, 7.3)),
    sweep: brief === "working" || restyle === "working" ? (t * 2.5) % 1 : 0,
    beam: picked ? (t * 0.8) % 1 : 0,
  };
}

export const FINISHED = momentAt(LENGTH);
export const same = (a: Moment, b: Moment) => (Object.keys(a) as (keyof Moment)[]).every((key) => a[key] === b[key]);
