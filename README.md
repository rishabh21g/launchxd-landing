# LaunchXd landing page

The website of [LaunchXd](https://github.com/rishabh21g/launchxd), the free, open-source AI video editor that runs on your own Claude subscription, and of LaunchXd Pro, an app of its own that adds the content studio.

The page is a film you scrub. Cue, the play wedge from the logo, reacts all the way down, and the timeline at the bottom is the navigation. It has the look of the app: flat charcoal, one soft fill, Schibsted Grotesk with headlines in Source Serif 4. `/features` shows everything LaunchXd can do, with a page for each feature.

## Run it

```sh
bun install
bun run dev
```

`bun run build` makes the production build, `bun run lint` and `bunx tsc --noEmit` check it.

Set `NEXT_PUBLIC_SITE_URL` to the site's address when you deploy, so links in search results and social cards are right. On Vercel it is found by itself.

## When LaunchXd Pro is out

What is only in LaunchXd Pro is marked `soon` in `src/lib/features.ts` and `src/lib/agents.ts`, and is shown only as "Coming next". When Pro is out, set `RELEASED` to `true` in `src/lib/release.ts`: everything marked moves to the rest, gets its pages and a Pro mark, and the two redirects in `next.config.ts` end. Until then the pricing section shows Pro as coming, with its planned prices and nothing to buy. LaunchXd stays free and MIT either way. Those facts are in `src/lib/pricing.ts`.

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

## Accounts and LaunchXd Pro

Sign-in, payments with Dodo and the download of LaunchXd Pro, in `src/server`. Without its settings only the site runs: the API answers 503 and the account pages are not found.

```bash
docker compose up -d          # Postgres on 127.0.0.1:5439
cp .env.example .env.local    # says where each value comes from
bun run keys                  # makes the two keys, and the public one for cli/editor/pro-server.json of the apps
bun run db:migrate
bun run fakes                 # stand-ins for Dodo, email and GitHub. Shows the sign-in links
bun dev
bun run test                  # needs the Postgres above, and uses databases of its own
```

To use a real service, take its name out of `FAKES` and fill in its settings. For Dodo's webhooks on this computer, open a tunnel: `cloudflared tunnel --url http://localhost:3000`.

In production the `Dockerfile` runs it on Node. Run `node migrate.mjs` in the container before the first start and after an update with new migrations. It does not start with a setting missing, and says which.

`/terms`, `/privacy` and `/refunds` are drafts for the owner to read, and no page links to them yet.
