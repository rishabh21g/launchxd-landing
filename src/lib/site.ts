import { CLAIMS } from "./pricing";
import { RELEASED } from "./release";

const host = process.env.NEXT_PUBLIC_SITE_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE = {
  url: host ? (host.startsWith("http") ? host : `https://${host}`) : "http://localhost:3000",
  name: "LaunchXd",
  title: `LaunchXd: AI video editor${RELEASED ? " and content studio" : " for launch films"}`,
  /** the promise, as a headline */
  promise: RELEASED ? "From idea to finished post" : "From idea to finished video",
  description: `From idea to finished ${RELEASED ? "post" : "video"} on your own Claude plan: launch films, video edits, ${RELEASED ? "thumbnails, carousels and post ideas" : "captions, sound and thumbnails"}. ${CLAIMS.summary}`,
  command: "npx launchxd",
  macCommand: "npx launchxd@latest app",
  repo: "https://github.com/rishabh21g/launchxd",
  npm: "https://www.npmjs.com/package/launchxd",
  sponsor: "https://github.com/sponsors/rishabh21g",
  chai: "https://buymeachai.ezee.li/rishabh21g",
} as const;

export const KEYWORDS = [
  "agentic AI video editor",
  "agentic AI video editing",
  "AI video editor",
  "AI launch video maker",
  "launch trailer maker",
  "product launch video",
  "video inspiration",
  "Claude Code video editor",
  "Claude subscription",
  "AI video agents",
  "text based video editing",
  "transcript video editing",
  "remove filler words",
  "automatic captions",
  "talking head editing",
  "podcast clip editor",
  "brand kit video editor",
  "AI thumbnail maker",
  "AI color grading",
  "motion design",
  "motion graphics",
  "kinetic typography",
  "sound design",
  "AI sound design",
  "AI motion graphics",
  "edit video with Claude",
  "Remotion",
  "4K video export",
  "open source video editor",
  "Codex",
  "Descript alternative",
  "CapCut alternative",
  "Claude Code video skills",
  "OrionEdits alternative",
  "how to make a product launch video",
  "edit video with Claude Code",
  "YouTube thumbnail maker for brands",
  "resize video for social media",
  ...(RELEASED ? ["competitor content research", "social media post ideas", "LinkedIn carousel PDF maker", "content calendar for small teams"] : []),
  "LaunchXd",
];

/** What Cue, the character, can be doing. The label is what the pill says. */
export const MOODS = {
  asleep: "Asleep",
  rolling: "Rolling",
  listening: "Listening",
  cutting: "Cutting",
  fixing: "Fixing it",
  showing: "Showing",
  crew: "With the crew",
  curious: "Curious",
  ready: "Ready",
} as const;
export type Mood = keyof typeof MOODS;

/** The page's scenes, in order. The timeline and Cue's mood in the pill are drawn from these. */
export const SCENES: readonly { id: string; label: string; mood: Mood }[] = [
  { id: "opening", label: "Opening", mood: "showing" },
  { id: "story", label: "Story", mood: "rolling" },
  { id: "making", label: "Making", mood: "listening" },
  { id: "cut", label: "Cut", mood: "cutting" },
  { id: "point", label: "Point", mood: "fixing" },
  { id: "films", label: "Films", mood: "showing" },
  { id: "agents", label: "Agents", mood: "crew" },
  { id: "next", label: "Next", mood: "curious" },
  { id: "compare", label: "Compare", mood: "curious" },
  { id: "pricing", label: "Pricing", mood: "showing" },
  { id: "questions", label: "Questions", mood: "curious" },
  { id: "start", label: "Start", mood: "ready" },
];
