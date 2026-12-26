# LaunchXd landing page

The website of [LaunchXd](https://github.com/rishabh21g/launchxd), the agentic AI video studio that runs on your own Claude subscription: launch trailers, video editing, and inspiration from posts you love.

The page is a film you scrub. Cue, the play wedge from the logo, reacts all the way down, and the timeline at the bottom is the navigation. `/features` shows everything LaunchXd can do, with a page for each feature.

## Run it

```sh
bun install
bun run dev
```

`bun run build` makes the production build, `bun run lint` and `bunx tsc --noEmit` check it.

Set `NEXT_PUBLIC_SITE_URL` to the site's address when you deploy, so links in search results and social cards are right. On Vercel it is found by itself.

## Where things are

| | |
|---|---|
| `src/lib/site.ts` | title, description, keywords, links, and the sections on the timeline |
| `src/lib/features.ts` | every feature, and the words on its page |
| `src/lib/compare.ts` | the comparison tables, their sources and the date they were checked |
| `src/lib/questions.ts` | the questions, also used in structured data and `llms.txt` |
| `src/lib/schema.ts`, `src/lib/og.tsx` | structured data, and the images shown when a link is shared |
| `src/components/cue/` | Cue and its moods |
| `src/components/editor/` | the live editor in the Making section, ported from LaunchXd's own |
| `src/components/features/demos/` | the moving picture of each feature |
| `src/lib/films.ts` | the films. Stills are in `public/films`, videos on LaunchXd's `site-media` release |
| `src/components/sections/` | one file for each section |
| `src/app/globals.css` | colours, type, spacing, and the grounds a section can stand on |

## Made with

Next.js, Tailwind CSS, GSAP and Motion, with free MIT components: `gooey-text-reveal` and `image-trail` from [Vengeance UI](https://www.vengeanceui.com), `copy-button` from [Arc](https://www.uiarc.dev), `infinite-marquee` from [Wensity UI](https://ui.wensity.com), and buttons, dialog and accordion from [shadcn/ui](https://ui.shadcn.com).

The painting is [Twilight in the Wilderness](https://www.clevelandart.org/art/1965.233) by Frederic Edwin Church, 1860, The Cleveland Museum of Art, CC0. The films' names and logos belong to their owners. The fonts in `assets/fonts` are Schibsted Grotesk and Source Serif 4, under the SIL Open Font License.
