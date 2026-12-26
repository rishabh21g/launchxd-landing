import type { Metadata } from "next";
import { Accent } from "@/components/brand";
import { CompareTable } from "@/components/comparison";
import { Cue } from "@/components/cue/cue";
import { Reveal } from "@/components/features/reveal";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { CHECKED, COMPARISONS } from "@/lib/compare";
import { compareSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

const card = {
  title: `${SITE.name} vs Descript, CapCut, Premiere and HyperFrames`,
  description: `${SITE.name} compared with Descript, CapCut and Premiere, and with HyperFrames, video-use, OrionEdits and OpenVibeCut: price, features and when to pick each.`,
};

export const metadata: Metadata = {
  ...card,
  alternates: { canonical: "/compare" },
  openGraph: { type: "website", siteName: SITE.name, url: "/compare", ...card },
  twitter: { card: "summary_large_image", ...card },
};

export default function ComparePage() {
  return (
    <>
      <JsonLd data={compareSchema(card)} />
      <SiteHeader mood="curious" />
      <main>
        <Reveal>
          <section className="gutter pt-36 pb-16 sm:pb-24">
            <div className="mx-auto flex max-w-7xl flex-col-reverse gap-10 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 data-title className="text-display font-medium">
                  Side by <Accent>side</Accent>
                </h1>
                <p data-rise className="mt-7 max-w-[46ch] text-lede text-muted-foreground">
                  {SITE.name} next to other editors, agent skills and tools by small creators. The facts are from each product&apos;s own pages, read in {CHECKED}. &ldquo;Not listed&rdquo; means they do not say.
                </p>
              </div>
              <div data-pop className="shrink-0">
                <Cue mood="curious" className="size-28 sm:size-44" />
              </div>
            </div>
          </section>

          {COMPARISONS.map((comparison, i) => (
            <section key={comparison.id} id={comparison.id} className={cn("gutter py-20 sm:py-28", i % 2 === 0 ? "ground-paper" : "ground-ink")}>
              <div className="mx-auto max-w-7xl">
                <h2 className="text-title font-medium">{comparison.name}</h2>
                <p className="mt-4 mb-10 text-lede text-muted-foreground sm:mb-14">{comparison.line}</p>
                <CompareTable comparison={comparison} />
                <h3 className="mt-16 text-2xl font-medium">When to pick each</h3>
                <dl className="mt-8 grid gap-x-12 gap-y-10 sm:grid-cols-2">
                  {comparison.products.map(({ name, pick, sources }) => (
                    <div key={name}>
                      <dt className="text-lg font-medium">{name}</dt>
                      <dd className="mt-2 text-muted-foreground">{pick}</dd>
                      <dd className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                        {sources.map(([label, url]) => (
                          <a key={url} href={url} aria-label={`${name}: ${label}`} className="underline underline-offset-4">
                            {label}
                          </a>
                        ))}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </section>
          ))}
        </Reveal>
        <p className="gutter mt-12 text-sm text-muted-foreground">
          <span className="mx-auto block max-w-7xl">Product names belong to their owners. {SITE.name} is not affiliated with them.</span>
        </p>
      </main>
      <div className="pt-24">
        <SiteFooter />
      </div>
    </>
  );
}
