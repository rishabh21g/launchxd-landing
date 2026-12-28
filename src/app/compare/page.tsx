import type { Metadata } from "next";
import { Heading, LINK } from "@/components/brand";
import { CompareTable } from "@/components/comparison";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { CHECKED, COMPARISONS } from "@/lib/compare";
import { compareSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";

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
      <SiteHeader />
      <main className="gutter">
        <div className="mx-auto max-w-7xl">
          <div className="pt-[clamp(4rem,9vw,7.5rem)]">
            <h1 className="font-serif text-display">Side by side</h1>
            <p className="mt-5 max-w-[58ch] text-lede text-muted-foreground">
              {SITE.name} next to other editors, agent skills and tools by small creators. The facts are from each product&apos;s own pages, read in {CHECKED}. &ldquo;Not listed&rdquo; means they do not say.
            </p>
          </div>

          {COMPARISONS.map((comparison) => (
            <section key={comparison.id} id={comparison.id} className="pt-[clamp(4rem,8vw,7rem)]">
              <Heading title={comparison.name} line={comparison.line} className="mb-10" />
              <CompareTable comparison={comparison} />
              <h3 className="mt-14 font-serif text-2xl">When to pick each</h3>
              <dl className="mt-6 grid gap-x-12 gap-y-8 sm:grid-cols-2">
                {comparison.products.map(({ name, pick, sources }) => (
                  <div key={name}>
                    <dt className="font-medium">{name}</dt>
                    <dd className="mt-1.5 leading-7 text-muted-foreground">{pick}</dd>
                    <dd className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                      {sources.map(([label, url]) => (
                        <a key={url} href={url} aria-label={`${name}: ${label}`} className={LINK}>
                          {label}
                        </a>
                      ))}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          ))}
          <p className="mt-20 text-sm text-muted-foreground">Product names belong to their owners. {SITE.name} is not affiliated with them.</p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
