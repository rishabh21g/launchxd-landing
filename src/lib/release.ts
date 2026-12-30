/**
 * Whether LaunchXd Pro is out. LaunchXd itself is the free video editor, and all that is marked `soon` is only in Pro, an app
 * of its own. Turn this on at Pro's release and nothing else: what is marked moves from "Coming next" to the rest and gets
 * its own pages, and the pictures of the app lose the word "Preview".
 */
export const RELEASED: boolean = false;

/** What people get today from a list where the rest is marked `soon`. */
export const today = <T extends { soon?: boolean }>(all: readonly T[]) => all.filter(({ soon }) => RELEASED || !soon);
export const coming = <T extends { soon?: boolean }>(all: readonly T[]) => all.filter(({ soon }) => !RELEASED && soon);
