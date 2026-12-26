import type { Group } from "@/lib/features";
import type { Mood } from "@/lib/site";

type Look = { ground: string; mood: Mood; body?: "ink" };

/** Each group's ground and what Cue does there, on the list and on the feature's own page. */
export const LOOKS: Record<Group, Look> = {
  make: { ground: "ground-ink", mood: "rolling" },
  edit: { ground: "ground-paper", mood: "cutting" },
  change: { ground: "ground-ink", mood: "fixing" },
  finish: { ground: "ground-flare", mood: "listening", body: "ink" },
  run: { ground: "ground-paper", mood: "crew" },
};
