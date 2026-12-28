/**
 * Whether the version after 0.15.0 is on npm. Turn it on at the release and nothing else: what is marked `soon` moves from
 * "Coming next" to the rest, gets its own pages, and the pictures of the app lose the word "Preview".
 */
export const RELEASED: boolean = false;

/** What people get today from a list where the rest is marked `soon`. */
export const today = <T extends { soon?: boolean }>(all: readonly T[]) => all.filter(({ soon }) => RELEASED || !soon);
export const coming = <T extends { soon?: boolean }>(all: readonly T[]) => all.filter(({ soon }) => !RELEASED && soon);
