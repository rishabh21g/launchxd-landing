import { Source_Serif_4 } from "next/font/google";
import Link from "next/link";
import { LINK } from "@/components/brand";
import { Cue } from "@/components/cue/cue";
import { SITE } from "@/lib/site";

/** The slant of the Xd in the logo. It is only used down here, so it is not loaded ahead. */
const slanted = Source_Serif_4({ subsets: ["latin"], style: "italic", axes: ["opsz"], preload: false });

const LINKS = [
  ["GitHub", SITE.repo],
  ["npm", SITE.npm],
  ["Releases", `${SITE.repo}/releases`],
  ["Guide", `${SITE.repo}/blob/main/docs/GUIDE.md`],
  ["Sponsor", SITE.sponsor],
  ["Buy me a chai", SITE.chai],
] as const;

/** The name as wide as the page, with Cue on the n. Every length is in em: the type is about 4.6 em wide, so 21cqw fills its box. */
function Wordmark() {
  return (
    <div className="@container">
      <div role="img" aria-label={SITE.name} className="relative text-[21cqw] leading-none whitespace-nowrap select-none">
        <div aria-hidden className="h-[0.9em] overflow-y-clip font-semibold tracking-[-0.045em]">
          Launch<span className={`${slanted.className} text-[1.04em] font-normal tracking-[-0.03em]`}>Xd</span>
        </div>
        <Cue className="pointer-events-none absolute -top-[0.455em] left-[1.59em] block size-[1em]" />
      </div>
    </div>
  );
}

export function SiteFooter() {
  const link = "focus-ring rounded-md hover:text-foreground";
  return (
    <footer className="gutter overflow-x-clip pt-24 pb-8">
      <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-8 border-t pt-10 text-sm text-muted-foreground lg:grid-cols-2">
        <ul className="flex flex-wrap content-start gap-x-8 gap-y-3">
          <li>
            <Link href="/features" className={link}>
              Features
            </Link>
          </li>
          <li>
            <Link href="/compare" className={link}>
              Compare
            </Link>
          </li>
          {LINKS.map(([name, href]) => (
            <li key={name}>
              <a href={href} className={link}>
                {name}
              </a>
            </li>
          ))}
        </ul>
        <p className="max-w-[80ch]">
          MIT licensed, made by{" "}
          <a href="https://github.com/rishabh21g" className={LINK}>
            rishabh21g
          </a>
          . LaunchXd is independent and not affiliated with Anthropic or OpenAI. Painting: Frederic Edwin Church, Twilight in the Wilderness, 1860, The Cleveland Museum of Art, CC0.
        </p>
      </div>
      <div className="mx-auto max-w-7xl pt-[max(5rem,12vw)]">
        <Wordmark />
      </div>
    </footer>
  );
}
