"use client";

import { change } from "./demos/change";
import { edit } from "./demos/edit";
import { finish } from "./demos/finish";
import { make } from "./demos/make";
import { run } from "./demos/run";
import type { Demos } from "./demos/types";

const DEMOS: Demos = { ...make, ...edit, ...change, ...finish, ...run };

/** The moving picture of a feature. It fills its parent, which sets the size. */
export function Demo({ slug }: { slug: string }) {
  const Picture = DEMOS[slug];
  return Picture ? <Picture /> : null;
}
