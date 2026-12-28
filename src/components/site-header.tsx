import { Coffee, Heart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

const LINK = "focus-ring rounded-md py-2 text-muted-foreground transition-colors duration-(--motion-press) hover:text-foreground";

/** One flat bar that stays at the top: the name, the pages, and two ways to say thanks. */
export function SiteHeader() {
  return (
    <header className="gutter sticky top-0 z-40 border-b bg-background">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4">
        <Link href="/" aria-label="LaunchXd, home" className="focus-ring -ml-2 shrink-0 rounded-md">
          <Image src="/brand/lockup-dark.svg" alt="" width={489} height={148} className="h-11 w-auto" unoptimized />
        </Link>
        <nav aria-label="Site" className="flex items-center gap-4 text-sm sm:gap-7">
          <Link href="/features" className={LINK}>
            Features
          </Link>
          <Link href="/compare" className={cn(LINK, "max-sm:hidden")}>
            Compare
          </Link>
          <Link href="/#films" className={cn(LINK, "max-sm:hidden")}>
            Films
          </Link>
          <a href={SITE.repo} className={cn(LINK, "max-sm:hidden")}>
            GitHub
          </a>
          <span className="flex items-center gap-1">
            <Button variant="ghost" className="max-md:w-9 max-md:rounded-full max-md:px-0 pointer-coarse:max-md:size-11" nativeButton={false} render={<a href={SITE.sponsor} role="link" aria-label="Sponsor" />}>
              <Heart />
              <span className="max-md:hidden">Sponsor</span>
            </Button>
            <Button variant="secondary" className="max-md:w-9 max-md:rounded-full max-md:px-0 pointer-coarse:max-md:size-11" nativeButton={false} render={<a href={SITE.chai} role="link" aria-label="Buy me a chai" />}>
              <Coffee />
              <span className="max-md:hidden">Buy me a chai</span>
            </Button>
          </span>
        </nav>
      </div>
    </header>
  );
}
