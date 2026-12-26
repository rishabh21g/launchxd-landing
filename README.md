# LaunchXd landing page

The website of [LaunchXd](https://github.com/rishabh21g/launchxd), the agentic AI video studio that runs on your own Claude subscription: launch trailers, video editing, and inspiration from posts you love.

The page is a film you scrub. The timeline at the bottom is its navigation, and each clip is a section.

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
| `src/lib/films.ts` | the films. Stills are in `public/films`, videos on LaunchXd's `site-media` release |
| `src/components/sections/` | one file for each section |
| `src/app/globals.css` | colours, type and spacing |

## Made with

Next.js, Tailwind CSS, GSAP and Motion, with free MIT components: `gooey-text-reveal` and `image-trail` from [Vengeance UI](https://www.vengeanceui.com), `copy-button` from [Arc](https://www.uiarc.dev), `infinite-marquee` from [Wensity UI](https://ui.wensity.com), and buttons, dialog and accordion from [shadcn/ui](https://ui.shadcn.com).

The painting is [Twilight in the Wilderness](https://www.clevelandart.org/art/1965.233) by Frederic Edwin Church, 1860, The Cleveland Museum of Art, CC0. The films' names and logos belong to their owners.
