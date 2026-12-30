import type { Mood } from "./site";

/** `job` is the line over the name in the credits, and `mood` what Cue does there. */
export type Agent = { job: string; name: string; skill: string; mood: Mood; /** only in LaunchXd Pro */ soon?: boolean };

/** The crew. Those without `soon` have their skill in the launchxd repo. */
export const AGENTS: Agent[] = [
  { job: "Directed and animated by", name: "Director", skill: "launchxd", mood: "rolling" },
  { job: "After a post you love, studied by", name: "Inspire", skill: "launchxd-inspire", mood: "curious" },
  { job: "Effects and kinetic type by", name: "Studio", skill: "launchxd-studio", mood: "showing" },
  { job: "Interviews cut by", name: "Talking head", skill: "launchxd-talking-head", mood: "cutting" },
  { job: "Graded by", name: "Colour", skill: "launchxd-color", mood: "curious" },
  { job: "Sound and mix by", name: "Sound", skill: "launchxd-sound", mood: "listening" },
  { job: "Covers designed by", name: "Thumbnail", skill: "launchxd-thumbnail", mood: "showing" },
  { job: "Music, fonts and photos found by", name: "Scout", skill: "launchxd-assets", mood: "fixing" },
  { job: "Your brand's look by", name: "Design", skill: "launchxd-design", mood: "showing", soon: true },
  { job: "Carousels and images by", name: "Posts", skill: "launchxd-posts", mood: "showing", soon: true },
  { job: "Why it works, explained by", name: "Decode", skill: "launchxd-decode", mood: "curious", soon: true },
  { job: "Web pages in 3D by", name: "Web", skill: "launchxd-web", mood: "rolling", soon: true },
];
