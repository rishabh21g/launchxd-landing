# LaunchXd landing page

The website of [LaunchXd](https://github.com/rishabh21g/launchxd), the AI video editor and content studio that runs on your own Claude subscription. It goes from idea to finished post: launch films, video edits, thumbnails, carousels and ideas for what to post next.

The page is a film you scrub. Cue, the play wedge from the logo, reacts all the way down, and the timeline at the bottom is the navigation. It has the look of the app: flat charcoal, one soft fill, Schibsted Grotesk with headlines in Source Serif 4. `/features` shows everything LaunchXd can do, with a page for each feature.

## Run it

```sh
bun install
bun run dev
```

`bun run build` makes the production build, `bun run lint` and `bunx tsc --noEmit` check it.

Set `NEXT_PUBLIC_SITE_URL` to the site's address when you deploy, so links in search results and social cards are right. On Vercel it is found by itself.

## At a release

What is not on npm yet is marked `soon` in `src/lib/features.ts` and `src/lib/agents.ts`, and is shown only as "Coming next". When the version is out, set `RELEASED` to `true` in `src/lib/release.ts`: everything marked moves to the rest and gets its pages. Until then the pricing section shows Pro as coming, with its planned prices and nothing to buy. The switch changes every word about price and licence: 0.15.0 is free and MIT, and the next version has LaunchXd Pro and its own licence. Those facts are in `src/lib/pricing.ts`.

## Where things are

| | |
|---|---|
| `src/lib/site.ts` | title, description, keywords, links, and the sections on the timeline |
| `src/lib/features.ts` | every feature, and the words on its page |
| `src/lib/release.ts` | the switch between "Coming next" and out now |
| `src/lib/pricing.ts` | prices, what is free and in Pro, and the licence |
| `src/lib/agents.ts` | the agents |
| `src/lib/guides.ts` | the guides at `/guides`, one for each search they answer |
| `src/lib/compare.ts` | the comparison tables, their sources and the date they were checked |
| `src/lib/questions.ts` | the questions, also used in structured data and `llms.txt` |
| `src/lib/schema.ts` | structured data |
| `src/lib/og.tsx`, `src/lib/og-art.tsx` | the images shown when a link is shared, and the pictures drawn on them |
| `src/components/cue/` | Cue and its moods |
| `src/components/app/` | the pages of the app, drawn with made-up people, posts and plans |
| `src/components/editor/` | the film and video editors, drawn after LaunchXd's own |
| `src/components/features/demos/` | the moving picture of each feature |
| `src/lib/films.ts` | the films. Stills are in `public/films`, videos on LaunchXd's `site-media` release |
| `src/components/sections/` | one file for each section |
| `src/app/globals.css` | colours, type, spacing, motion and the two grounds, in step with the app's own |

## Made with

Next.js, Tailwind CSS, Base UI, GSAP and Motion, with free MIT components: `gooey-text-reveal` and `image-trail` from [Vengeance UI](https://www.vengeanceui.com), `infinite-marquee` from [Wensity UI](https://ui.wensity.com), and buttons, dialog and accordion after [shadcn/ui](https://ui.shadcn.com). The colour icons in `public/icons` are [Fluent UI System Icons](https://github.com/microsoft/fluentui-system-icons), MIT, Copyright (c) 2020 Microsoft Corporation.

The painting is [Twilight in the Wilderness](https://www.clevelandart.org/art/1965.233) by Frederic Edwin Church, 1860, The Cleveland Museum of Art, CC0. The films' names and logos belong to their owners. The fonts in `assets/fonts` are Instrument Sans, Schibsted Grotesk and Source Serif 4, under the SIL Open Font License.
