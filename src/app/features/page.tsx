import type { Metadata } from "next";
import { Heading } from "@/components/brand";
import { FeatureCard } from "@/components/features/card";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { COMING, FEATURES, GROUPS, type Feature } from "@/lib/features";
import { featuresSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";

const card = {
  title: `Everything the ${SITE.name} AI video editor can do`,
  description: `All ${FEATURES.length} features of ${SITE.name}: launch trailers, inspiration from posts, text-based editing, captions, motion graphics, sound design and 4K export.`,
};

export const metadata: Metadata = {
  ...card,
  alternates: { canonical: "/features" },
  openGraph: { type: "website", siteName: SITE.name, url: "/features", ...card },
  twitter: { card: "summary_large_image", ...card },
};

type Part = { id: string; name: string; line: string; features: Feature[]; page?: boolean };
const PARTS: Part[] = [
  ...GROUPS.map(({ id, name, line }) => ({ id, name, line, features: FEATURES.filter(({ group }) => group === id) })),
  ...(COMING.length ? [{ id: "coming", name: "Coming next", line: "Being finished for the next version. You cannot use these yet.", features: COMING, page: false }] : []),
];

export default function Features() {
  return (
    <>
      <JsonLd data={featuresSchema()} />
      <SiteHeader />
      <main className="gutter">
        <div className="mx-auto max-w-7xl">
          <div className="pt-[clamp(4rem,9vw,7.5rem)]">
            <h1 className="font-serif text-display">Everything it can do</h1>
            <p className="mt-5 text-lede text-muted-foreground">{FEATURES.length} things, from the first sentence to the file you post.</p>
          </div>
          {PARTS.map(({ id, name, line, features, page }) => (
            <section key={id} id={id} className="pt-[clamp(4rem,8vw,7rem)]">
              <Heading title={name} line={line} />
              <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {features.map((feature) => (
                  <FeatureCard key={feature.slug} feature={feature} page={page} />
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
