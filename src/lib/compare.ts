import { PRO_PRICE } from "./pricing";
import { RELEASED } from "./release";
import { SITE } from "./site";

/** When the facts below were last read on each product's own pages. */
export const CHECKED = "December 2026";

export type Product = {
  name: string;
  /** When it is the better choice. */
  pick: string;
  sources: readonly (readonly [label: string, url: string])[];
};
export type Comparison = {
  id: "editors" | "skills" | "makers";
  name: string;
  line: string;
  /** LaunchXd first. Every row has a cell for each, in this order. */
  products: readonly Product[];
  rows: readonly { about: string; cells: readonly string[] }[];
};

const US = [["README", `${SITE.repo}#readme`]] as const;

/** A cell says "Not listed" when the product's own pages do not say, which is not the same as no. */
export const COMPARISONS: readonly Comparison[] = [
  {
    id: "editors",
    name: "Video editors",
    line: "Next to the apps most people edit in.",
    products: [
      { name: SITE.name, pick: "You want a launch film from a brief, or edits by asking, on the Claude plan you already pay for.", sources: US },
      {
        name: "Descript",
        pick: "You want transcript editing in a finished app, with nothing to install from a terminal.",
        sources: [["Pricing", "https://www.descript.com/pricing"], ["Underlord", "https://www.descript.com/underlord"]],
      },
      {
        name: "CapCut",
        pick: "You edit on your phone, or want a template for a quick social clip.",
        sources: [["Home", "https://www.capcut.com/"], ["Transcript editing", "https://www.capcut.com/tools/video-transcript-editing"], ["Filler words", "https://www.capcut.com/tools/filler-words"]],
      },
      {
        name: "Premiere",
        pick: "You cut long projects from many clips and want control of every frame.",
        sources: [["Product", "https://www.adobe.com/products/premiere.html"], ["Plans", "https://www.adobe.com/products/premiere/plans.html"], ["Text-based editing", "https://helpx.adobe.com/premiere/desktop/edit-projects/edit-video-using-text-based-editing/overview-of-text-based-editing.html"]],
      },
    ],
    rows: [
      { about: "Price", cells: [RELEASED ? `Free to make and edit films. Pro is ${PRO_PRICE}. Uses your own Claude or Codex plan` : "Free. Uses your own Claude or Codex plan", "Free at 720p with a watermark, then paid plans", "Free, with a paid Pro plan", "Subscription, after a 7-day trial"] },
      { about: "Edit by asking", cells: ["Yes, or click a thing and say the change", "Yes, with Underlord", "Yes, with EditPilot", "AI Assistant sorts clips and makes rough cuts"] },
      { about: "Edit by transcript", cells: ["Yes", "Yes", "Yes, on desktop", "Yes"] },
      { about: "Cut filler words", cells: ["Yes", "Yes", "Yes", "Yes"] },
      { about: "Motion graphics", cells: ["Designed and animated from your brief", "Clips and images from a prompt", "Templates", "Templates for titles and graphics"] },
      { about: "Join several clips", cells: ["Not yet, one video at a time", "Yes", "Yes", "Yes"] },
      { about: "Where it runs", cells: ["Your browser on macOS or Linux, or a Mac app", "Desktop and web", "Windows, Mac, phone and web", "Desktop and phone"] },
      { about: "Open source", cells: [RELEASED ? "Only its agents, MIT" : "Yes, MIT", "No", "No", "No"] },
    ],
  },
  {
    id: "skills",
    name: "Agent skills",
    line: "Next to other skills that teach a coding agent to make video.",
    products: [
      { name: SITE.name, pick: "You want launch films and talking-head edits from one crew, with an editor to change them in.", sources: US },
      {
        name: "HyperFrames",
        pick: "You want films written in HTML, a desktop app, or rendering in the cloud.",
        sources: [["GitHub", "https://github.com/heygen-com/hyperframes"]],
      },
      {
        name: "Remotion skills",
        pick: "You write React and want your agent to know Remotion well.",
        sources: [["GitHub", "https://github.com/remotion-dev/skills"], ["Licence", "https://www.remotion.dev/license"]],
      },
      {
        name: "video-use",
        pick: "You have a folder of raw takes and want one finished cut from a chat.",
        sources: [["GitHub", "https://github.com/browser-use/video-use"]],
      },
    ],
    rows: [
      { about: "Made for", cells: ["Launch films and talking-head edits", "Any video written as HTML", "Any video written in Remotion", "Cutting raw footage"] },
      { about: "Editor", cells: ["Yes, in your browser", "Yes, in the browser or a desktop app", "Yes, Remotion Studio", "None, you chat with the agent"] },
      { about: "Cut filler words", cells: ["Yes", "Script-based editing in Studio", "Not listed", "Yes"] },
      { about: "Follow a reference", cells: ["Takes the pace and look of a post you link", "Rebuilds a video file as an editable project", "Not listed", "Not listed"] },
      { about: "Extra API key", cells: ["None", "None to render on your computer", "None to render on your computer", "ElevenLabs, for the transcript"] },
      { about: "Works with", cells: ["Claude Code, Codex, Cursor", "Claude Code, Codex, Cursor, Gemini CLI", "Claude Code, Codex, OpenCode and more", "Claude Code, Codex and more"] },
      { about: "Licence", cells: [RELEASED ? "Agents MIT, the app under the LaunchXd licence. Films use Remotion, under its own" : "MIT. Films use Remotion, under its own licence", "Apache 2.0", "Remotion's own, free for up to 3 people", "MIT"] },
    ],
  },
  {
    id: "makers",
    name: "Small creators",
    line: "Next to tools by other small teams that run on your own coding agent.",
    products: [
      { name: SITE.name, pick: "You want launch films and talking-head edits, and to click anything in the film to change it.", sources: US },
      {
        name: "OrionEdits",
        pick: "You make short reels on Windows or Mac and want ready-made looks.",
        sources: [["Home", "https://orionedits.com/"], ["Pricing", "https://orionedits.com/ai-video-editor-lifetime-deal/"]],
      },
      {
        name: "OpenVibeCut",
        pick: "You join several clips, or want a free editor that also runs on Windows.",
        sources: [["GitHub", "https://github.com/manoswe/OpenVibeCut"]],
      },
      {
        name: "MakeMyClip",
        pick: "You want a rough cut to finish in Final Cut Pro, DaVinci Resolve or Premiere Pro.",
        sources: [["GitHub", "https://github.com/MakeMyClip/editor"]],
      },
      {
        name: "Launch Motion Library",
        pick: "You want one short launch film from a product link, and nothing else to learn.",
        sources: [["GitHub", "https://github.com/acooldora/launch-video-skills"]],
      },
    ],
    rows: [
      { about: "Price", cells: [RELEASED ? `Free to make and edit films. Pro is ${PRO_PRICE}` : "Free", "$29 a month, $99 a year, or once from $29, rising to $99", "Free", "Free", "Free"] },
      { about: "Launch films", cells: ["Yes, from a brief", "Made for short reels", "Yes, as editable layers", "Not listed", "Yes, 20 seconds from a product link"] },
      { about: "Edit your footage", cells: ["Yes, one video at a time", "Yes", "Yes, and joins clips", "Yes, and joins clips", "Not listed"] },
      { about: "Cuts by itself", cells: ["Pauses and filler words", "Pauses, filler words and retakes", "Pauses, filler words and retakes", "Pauses and repeated takes", "Not listed"] },
      { about: "Follow a style", cells: ["From a post you link", "From a creator's latest reels", "From videos you like", "Not listed", "Not listed"] },
      { about: "Timeline", cells: ["Yes, in your browser", "Yes, in a desktop app", "Yes, in your browser", "Yes, in your browser", "None, you ask or edit the code"] },
      { about: "Works with", cells: ["Claude Code, Codex, Cursor", "Claude Code, Codex, Antigravity, OpenCode", "Claude Code, Codex and more", "Claude Code, Codex, any MCP app", "Agents that read skills, tested in Claude Code"] },
      { about: "Computers", cells: ["macOS and Linux", "macOS and Windows", "macOS, Windows and Linux", "macOS and Windows", "Not listed"] },
      { about: "Licence", cells: [RELEASED ? "LaunchXd licence, its agents MIT" : "MIT", "Paid app", "AGPL-3.0", "MIT", "MIT"] },
    ],
  },
];
