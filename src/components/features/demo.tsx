"use client";

import { brand } from "./demos/brand";
import { change } from "./demos/change";
import { edit } from "./demos/edit";
import { finish } from "./demos/finish";
import { make } from "./demos/make";
import { picture } from "./demos/picture";
import { posts } from "./demos/posts";
import { run } from "./demos/run";
import { soon } from "./demos/coming";
import type { Demos } from "./demos/types";

const DEMOS: Demos = { ...make, ...edit, ...change, ...finish, ...run, ...brand, ...picture, ...posts, ...soon };

/** The moving picture of a feature. It fills its parent, which sets the size. */
export function Demo({ slug }: { slug: string }) {
  const Picture = DEMOS[slug];
  return Picture ? <Picture /> : null;
}
