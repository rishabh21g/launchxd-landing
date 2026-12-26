const host = process.env.NEXT_PUBLIC_SITE_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const SITE = {
  url: host ? (host.startsWith("http") ? host : `https://${host}`) : "http://localhost:3000",
  name: "LaunchXd",
  title: "LaunchXd: agentic AI video editing and launch trailer studio on your Claude subscription",
  description:
    "Make launch trailers, edit your own videos and start from posts you love. An open-source studio of six AI agents that runs on your computer, with your own Claude subscription.",
  command: "npx launchxd",
  repo: "https://github.com/rishabh21g/launchxd",
  npm: "https://www.npmjs.com/package/launchxd",
} as const;

export const KEYWORDS = [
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
  "motion design",
  "motion graphics",
  "kinetic typography",
  "sound design",
  "Remotion",
  "4K video export",
  "open source video editor",
  "Codex",
  "LaunchXd",
];

/** The page's scenes, in order. The timeline at the bottom of the screen is drawn from these. */
export const SCENES = [
  { id: "opening", label: "Opening" },
  { id: "point", label: "Point" },
  { id: "cut", label: "Cut" },
  { id: "studio", label: "Editor" },
  { id: "films", label: "Films" },
  { id: "agents", label: "Agents" },
  { id: "start", label: "Start" },
  { id: "questions", label: "Questions" },
] as const;
