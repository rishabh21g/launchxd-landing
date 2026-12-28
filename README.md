# LaunchXd landing page

The website of [LaunchXd](https://github.com/rishabh21g/launchxd), the agentic AI video studio that runs on your own Claude subscription: launch trailers, video editing, and inspiration from posts you love.

The site has the look of the app: flat charcoal, one soft fill, Schibsted Grotesk with headlines in Source Serif 4. `/features` shows everything LaunchXd can do, with a page for each feature.

## Run it

```sh
bun install
bun run dev
```

`bun run build` makes the production build, `bun run lint` and `bunx tsc --noEmit` check it.

Set `NEXT_PUBLIC_SITE_URL` to the site's address when you deploy, so links in search results and social cards are right. On Vercel it is found by itself.

## At a release

What is not on npm yet is marked `soon` in `src/lib/features.ts` and `src/lib/agents.ts`, and is shown only as "Coming next". When the version is out, set `RELEASED` to `true` in `src/lib/release.ts`: everything marked moves to the rest and gets its pages.

## Where things are

| | |
|---|---|
| `src/lib/site.ts` | title, description, keywords and links |
| `src/lib/features.ts` | every feature, and the words on its page |
| `src/lib/release.ts` | the switch between "Coming next" and out now |
| `src/lib/agents.ts` | the agents |
| `src/lib/compare.ts` | the comparison tables, their sources and the date they were checked |
| `src/lib/questions.ts` | the questions, also used in structured data and `llms.txt` |
| `src/lib/schema.ts`, `src/lib/og.tsx` | structured data, and the images shown when a link is shared |
| `src/components/cue/` | Cue, the character, on the name in the footer |
| `src/components/app/` | the pages of the app, drawn with made-up people, posts and plans |
| `src/components/editor/` | the film and video editors, drawn after LaunchXd's own |
| `src/components/features/demos/` | the moving picture of each feature |
| `src/lib/films.ts` | the films. Stills are in `public/films`, videos on LaunchXd's `site-media` release |
| `src/components/sections/` | one file for each section |
| `src/app/globals.css` | colours, type, spacing and motion, in step with the app's own |

## Made with

Next.js, Tailwind CSS, Base UI and GSAP, with buttons, dialog and accordion after [shadcn/ui](https://ui.shadcn.com). The colour icons in `public/icons` are [Fluent UI System Icons](https://github.com/microsoft/fluentui-system-icons), MIT, Copyright (c) 2020 Microsoft Corporation.

The painting is [Twilight in the Wilderness](https://www.clevelandart.org/art/1965.233) by Frederic Edwin Church, 1860, The Cleveland Museum of Art, CC0. The films' names and logos belong to their owners. The fonts in `assets/fonts` are Schibsted Grotesk and Source Serif 4, under the SIL Open Font License.
