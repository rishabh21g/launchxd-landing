import Image from "next/image";
import { SITE } from "@/lib/site";

const LINKS = [
  ["GitHub", SITE.repo],
  ["npm", SITE.npm],
  ["Releases", `${SITE.repo}/releases`],
  ["Guide", `${SITE.repo}/blob/main/docs/GUIDE.md`],
  ["Sponsor", "https://github.com/sponsors/rishabh21g"],
  ["Buy me a chai", "https://buymeachai.ezee.li/rishabh21g"],
] as const;

export function SiteFooter() {
  return (
    <footer className="gutter pb-28">
      <div className="mx-auto max-w-7xl border-t pt-12">
        <Image src="/brand/lockup-dark.svg" alt="LaunchXd" width={489} height={148} className="-ml-4 h-20 w-auto" unoptimized />
        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm">
          {LINKS.map(([name, href]) => (
            <li key={name}>
              <a href={href} className="hover:underline hover:underline-offset-4">
                {name}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-[80ch] text-sm text-muted-foreground">
          MIT licensed, made by{" "}
          <a href="https://github.com/rishabh21g" className="underline underline-offset-4">
            rishabh21g
          </a>
          . LaunchXd is independent and not affiliated with Anthropic or OpenAI. Painting: Frederic Edwin Church, Twilight in the Wilderness, 1860, The Cleveland Museum of Art, CC0.
        </p>
      </div>
    </footer>
  );
}
