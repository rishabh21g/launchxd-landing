import type { Group } from "@/lib/features";
import type { Mood } from "@/lib/site";

type Look = { ground: string; mood: Mood };

/** Each group's ground and what Cue does there, on the list and on the feature's own page. */
export const LOOKS: Record<Group, Look> = {
  make: { ground: "ground-ink", mood: "rolling" },
  edit: { ground: "ground-raised", mood: "cutting" },
  change: { ground: "ground-ink", mood: "fixing" },
  finish: { ground: "ground-raised", mood: "listening" },
  plan: { ground: "ground-raised", mood: "curious" },
  run: { ground: "ground-ink", mood: "crew" },
};
