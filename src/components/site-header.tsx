import Image from "next/image";
import { SITE } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="gutter absolute inset-x-0 top-0 z-30 flex h-20 items-center justify-between">
      <a href="#opening" aria-label="LaunchXd, back to the start" className="-ml-2.5">
        <Image src="/brand/lockup-dark.svg" alt="LaunchXd" width={489} height={148} className="h-13 w-auto" unoptimized />
      </a>
      <div className="flex items-center gap-6 text-sm">
        <a href="#films" className="hover:underline hover:underline-offset-4">
          Films
        </a>
        <a href={SITE.repo} className="hover:underline hover:underline-offset-4">
          GitHub
        </a>
      </div>
    </header>
  );
}
