import { Bookmark, ChevronDown, Sparkles, UserPlus, UserSearch } from "lucide-react";
import { cn } from "@/lib/utils";
import { Cover } from "./covers";
import { Badge, Card, Choices, Press } from "./parts";
import { Page } from "./page";

/* People, posts and numbers here are made up. */

const PARTS = ["Trending", "Creators", "Patterns"];

const POSTS = [
  { cover: "question", shape: "aspect-[4/5]", times: "3.4x", title: "Why is every desk lamp too bright?", by: "Small Rooms", place: "YouTube" },
  { cover: "room", shape: "aspect-video", times: "2.8x", title: "One lamp, four rooms", by: "The Evening Desk", place: "YouTube" },
  { cover: "steps", shape: "aspect-square", times: "2.1x", title: "Three shots I use in every film", by: "Plain Cuts", place: "YouTube" },
  { cover: "sound", shape: "aspect-video", times: "1.9x", title: "What a cut sounds like", by: "Quiet Edits", place: "YouTube" },
  { cover: "words", shape: "aspect-[4/5]", times: "1.7x", title: "I removed half of the words", by: "Plain Cuts", place: "Added by you" },
  { cover: "before", shape: "aspect-square", times: "1.6x", title: "Before and after the grade", by: "Small Rooms", place: "YouTube" },
] as const;

/** Posts that did better than is usual for whoever made them. */
export function TrendingView() {
  return (
    <Page icon="discover" title="Discover" tabs={<Choices all={PARTS} now="Trending" />} actions={<Press face="fill">Look now</Press>}>
      <div className="columns-2 gap-4 @3xl:columns-3 @5xl:columns-4">
        {POSTS.map(({ cover, shape, times, title, by, place }) => (
          <Card key={title} className="mb-4 break-inside-avoid">
            <Cover name={cover} className={shape} />
            <div className="p-3.5">
              <p className="text-xs">
                <span className="text-xl leading-6 font-medium tracking-[-0.02em] tabular-nums">{times}</span> their usual
              </p>
              <p className="mt-1.5 text-sm leading-5 font-medium">{title}</p>
              <p className="mt-1.5 truncate text-xs text-muted-foreground">
                {by}, {place}
              </p>
              <div className="mt-3 flex gap-1.5 @max-2xl:hidden">
                <Press face="fill">Use this idea</Press>
                <Press>Decode</Press>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Page>
  );
}

const PEOPLE = [
  { name: "Small Rooms", why: "Short films about light in small flats. Opens on a question every time.", seen: "a list of home channels" },
  { name: "Plain Cuts", why: "Shows how an edit was made, one cut at a time.", seen: "an editors' newsletter" },
  { name: "The Evening Desk", why: "Calm desk films with no voice, only sound.", seen: "YouTube" },
  { name: "Quiet Edits", why: "Explains sound design with the picture turned off.", seen: "a talk's page" },
  { name: "Paper Models", why: "Product stories told with folded paper.", seen: "YouTube" },
  { name: "Nine to Night", why: "Follows one product through a whole day.", seen: "a design blog" },
];

export function CreatorsView() {
  return (
    <Page icon="creators" title="Discover" tabs={<Choices all={PARTS} now="Creators" />} actions={<Press face="white"><UserSearch /> Find creators</Press>}>
      <p className="mb-3 text-sm font-medium">Worth following</p>
      <div className="grid gap-4 @2xl:grid-cols-2 @5xl:grid-cols-3">
        {PEOPLE.map(({ name, why, seen }) => (
          <Card key={name} className="flex flex-col gap-3 p-4">
            <p className="flex items-center gap-3 text-sm font-medium">
              <span className="grid size-10 place-items-center rounded-full bg-accent text-base">{name.replace("The ", "")[0]}</span> {name}
            </p>
            <p className="text-sm leading-5">{why}</p>
            <p className="text-xs text-muted-foreground">Seen on {seen}</p>
            <p className="mt-auto flex gap-1.5">
              <Press face="fill">
                <UserPlus /> Follow
              </Press>
              <Press>Not for me</Press>
            </p>
          </Card>
        ))}
      </div>
    </Page>
  );
}

const BEATS = [
  { job: "Hook", share: 12, time: "0:00 to 0:03", how: "Asks what everybody has given up on asking." },
  { job: "Problem", share: 22, time: "0:03 to 0:08", how: "The same thing goes wrong three times, faster each time." },
  { job: "Turn", share: 10, time: "0:08 to 0:11", how: "Silence, and one still picture." },
  { job: "Proof", share: 40, time: "0:11 to 0:21", how: "The answer, in one take, without a cut." },
  { job: "Ask", share: 16, time: "0:21 to 0:25", how: "One line, and the name." },
];
const TONES = ["bg-paper", "bg-paper/50", "bg-paper/75", "bg-paper/35", "bg-paper/60"];

/** One pattern as it runs: how it opens, its beats in time, and what carries it. */
export function PatternView() {
  return (
    <Page icon="patterns" title="Discover" tabs={<Choices all={PARTS} now="Patterns" />} actions={<><Press face="fill" className="@max-2xl:hidden"><Bookmark /> Save</Press><Press face="white"><Sparkles /> Make mine</Press></>}>
      <div className="grid gap-8 @5xl:grid-cols-[minmax(0,1fr)_16rem]">
        <div>
          <p className="font-heading font-medium text-3xl leading-tight tracking-[-0.01em]">One question, one take</p>
          <p className="mt-2 max-w-prose text-sm leading-6 text-muted-foreground">
            <span className="font-medium text-foreground">Why it works.</span> It names a small daily annoyance, then answers it without a single cut.
          </p>
          <div className="mt-6 flex h-10 gap-1">
            {BEATS.map(({ job, share }, i) => (
              <span key={job} className={cn("rounded-md", TONES[i])} style={{ width: `${share}%` }} />
            ))}
          </div>
          <div className="mt-2">
            {BEATS.map(({ job, time, how }) => (
              <p key={job} className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-4 py-2 text-sm leading-6 @3xl:grid-cols-[6.5rem_6rem_minmax(0,1fr)]">
                <span className="font-mono text-xs leading-6 text-muted-foreground">{time}</span>
                <span className="font-medium">{job}</span>
                <span className="text-muted-foreground @max-3xl:hidden">{how}</span>
              </p>
            ))}
          </div>
        </div>
        <div className="grid content-start gap-5 text-sm @max-5xl:hidden">
          {[
            ["Pace", "Slow, then three quick cuts, then none."],
            ["Sound", "The room only. Music comes in on the turn."],
            ["Call to action", "Said once, at the very end."],
          ].map(([title, text]) => (
            <div key={title}>
              <p className="font-medium">{title}</p>
              <p className="mt-1 leading-6 text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </Page>
  );
}

const IDEAS = [
  { title: "The tab you never closed", place: "YouTube", hook: "It has been open since March. What is it still waiting for?", from: "the pattern One question, one take" },
  { title: "One week, one window", place: "LinkedIn", hook: "We worked in a single window for a week. Here is what broke first.", from: "a post by Plain Cuts" },
  { title: "What 40 tabs sound like", place: "Instagram", hook: "Turn your sound on. This is your browser at 5 pm.", from: "a post by Quiet Edits" },
  { title: "Closed for the evening", place: "X", hook: "The best feature we made is the one that closes everything.", from: "the pattern Say less" },
];

export function IdeasView() {
  return (
    <Page icon="ideas" title="Ideas" actions={<Press face="fill">Check now</Press>}>
      <div className="grid gap-4 @2xl:grid-cols-2">
        {IDEAS.map(({ title, place, hook, from }) => (
          <Card key={title} className="p-5">
            <p className="flex items-start justify-between gap-3 text-base leading-6 font-medium">
              {title} <Badge>{place}</Badge>
            </p>
            <p className="mt-2 text-sm leading-6">{hook}</p>
            <p className="mt-2 text-xs text-muted-foreground">From {from}</p>
            <p className="mt-4 flex gap-1.5">
              <Press face="fill">
                Make this <ChevronDown />
              </Press>
              <Press>
                <Bookmark /> Save
              </Press>
            </p>
          </Card>
        ))}
      </div>
    </Page>
  );
}
