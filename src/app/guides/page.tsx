import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Cue } from "@/components/cue/cue";
import { Reveal } from "@/components/features/reveal";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { GUIDES } from "@/lib/guides";
import { RELEASED } from "@/lib/release";
import { guidesSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";

const card = {
  title: `Guides to video and thumbnails${RELEASED ? ", posts and planning" : ""} | ${SITE.name}`,
  description: `Short guides: make a launch video, edit with Claude, keep thumbnails on brand and reuse one video${RELEASED ? ", make a carousel and follow competitors" : " everywhere"}.`,
};

export const metadata: Metadata = {
  ...card,
  alternates: { canonical: "/guides" },
  openGraph: { type: "website", siteName: SITE.name, url: "/guides", ...card },
  twitter: { card: "summary_large_image", ...card },
};

export default function Guides() {
  return (
    <>
      <JsonLd data={guidesSchema()} />
      <SiteHeader mood="curious" />
      <main>
        <Reveal>
          <section className="gutter pt-36 pb-16 sm:pt-44 sm:pb-24">
            <div className="mx-auto flex max-w-7xl flex-col-reverse gap-8 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 data-title className="max-w-[12ch] font-heading font-medium text-display">
                  {RELEASED ? "From idea to post" : "From idea to video"}
                </h1>
                <p data-rise className="mt-6 max-w-[46ch] text-lede text-muted-foreground">
                  Short guides, with the real steps and what {SITE.name} cannot do.
                </p>
              </div>
              <div data-pop className="shrink-0">
                <Cue mood="curious" className="size-24 sm:size-36 lg:size-52" />
              </div>
            </div>
          </section>
          <section className="ground-raised gutter py-20 sm:py-28">
            <ul className="mx-auto max-w-7xl">
              {GUIDES.map(({ slug, name, description }) => (
                <li key={slug} className="group relative grid gap-x-16 gap-y-4 border-t py-8 last:border-b sm:py-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_2.5rem] lg:items-center">
                  <h2 className="font-heading text-[clamp(1.625rem,2.8vw,2.5rem)] leading-[1.1] font-medium text-balance">
                    <Link href={`/guides/${slug}`} className="outline-none after:absolute after:inset-0 after:rounded-lg focus-visible:after:ring-2 focus-visible:after:ring-ring">
                      {name}
                    </Link>
                  </h2>
                  <p className="max-w-[52ch] text-muted-foreground">{description}</p>
                  <ArrowRight aria-hidden className="size-8 transition-transform duration-300 group-hover:translate-x-2 motion-reduce:transition-none max-lg:hidden" />
                </li>
              ))}
            </ul>
          </section>
        </Reveal>
      </main>
      <div className="pt-24">
        <SiteFooter />
      </div>
    </>
  );
}
