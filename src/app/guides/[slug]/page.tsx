import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Command } from "@/components/command";
import { CopyButton } from "@/components/copy-button";
import { Cue } from "@/components/cue/cue";
import { Frame } from "@/components/features/frame";
import { Reveal } from "@/components/features/reveal";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { feature } from "@/lib/features";
import { guide as find, GUIDES, WRITTEN } from "@/lib/guides";
import { guideSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

/** As the feature pages: built ahead, so an unknown name is a real 404. */
export const instant = false;

export function generateStaticParams() {
  return GUIDES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/guides/[slug]">): Promise<Metadata> {
  const guide = find((await params).slug);
  if (!guide) notFound();
  const { slug, title, description } = guide;
  const url = `/guides/${slug}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "article", siteName: SITE.name, url, title, description, publishedTime: WRITTEN, modifiedTime: WRITTEN },
    twitter: { card: "summary_large_image", title, description },
  };
}

const written = new Intl.DateTimeFormat("en", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(WRITTEN));

export default async function GuidePage({ params }: PageProps<"/guides/[slug]">) {
  const { slug } = await params;
  const at = GUIDES.findIndex((guide) => guide.slug === slug);
  if (at < 0) notFound();
  const { name, answer, mood, demo, steps, facts, not, asks, features } = GUIDES[at];
  const next = GUIDES[(at + 1) % GUIDES.length];

  return (
    <>
      <JsonLd data={guideSchema(GUIDES[at])} />
      <SiteHeader mood={mood} />
      <main>
        <Reveal>
          <section className={cn("gutter pt-36 sm:pt-44", demo ? "pb-[calc(min(24vw,19rem)+3.5rem)]" : "pb-20 sm:pb-28")}>
            <div className="mx-auto max-w-7xl">
              <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted-foreground">
                <Link href="/guides" className="underline underline-offset-4 hover:text-foreground">
                  Guides
                </Link>
              </nav>
              <div className="flex flex-col-reverse gap-8 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h1 data-title className="max-w-[15ch] font-heading font-medium text-display">
                    {name}
                  </h1>
                  <p className="mt-7 max-w-[58ch] text-lede">{answer}</p>
                  <p className="mt-5 text-sm text-muted-foreground">
                    Checked against {SITE.name} in <time dateTime={WRITTEN}>{written}</time>
                  </p>
                </div>
                <div data-pop className="shrink-0">
                  <Cue mood={mood} className="size-24 sm:size-36 lg:size-48" />
                </div>
              </div>
            </div>
          </section>

          <section className="ground-raised gutter flow-root pb-20 sm:pb-32">
            {demo && (
              <div data-rise className="mx-auto -mt-[min(24vw,19rem)] max-w-6xl">
                <Frame playable slug={demo} className="rounded-xl" />
              </div>
            )}
            <div className="mx-auto max-w-7xl pt-20 sm:pt-28">
              <h2 className="font-heading font-medium text-title">Step by step</h2>
              <ol className="mt-10 sm:mt-14">
                {steps.map(({ do: step, how, say }, i) => (
                  <li key={step} className="grid gap-x-10 gap-y-3 border-t py-8 sm:grid-cols-[4rem_minmax(0,1fr)] sm:py-10 lg:grid-cols-[4rem_minmax(0,1fr)_minmax(0,1.3fr)]">
                    <span aria-hidden className="font-heading text-3xl leading-none text-muted-foreground">
                      {i + 1}
                    </span>
                    <h3 className="text-2xl leading-tight font-medium tracking-[-0.02em] text-balance">{step}</h3>
                    <div className="sm:col-start-2 lg:col-start-3">
                      <p className="max-w-[60ch] text-lede">{how}</p>
                      {say && (
                        <div className="mt-5 flex items-start justify-between gap-4 rounded-2xl bg-muted py-3 pr-3 pl-4">
                          <p className={cn("py-1", say.startsWith("npx") && "font-mono")}>{say}</p>
                          <CopyButton value={say} of="it" />
                        </div>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section className="ground-ink gutter py-20 sm:py-32">
            <div className="mx-auto max-w-7xl">
              <h2 className="font-heading font-medium text-title">{facts.name}</h2>
              <p className="mt-4 max-w-[58ch] text-lede text-muted-foreground">{facts.line}</p>
              <dl className="mt-10 sm:mt-14">
                {facts.rows.map(([about, what]) => (
                  <div key={about} className="grid gap-x-10 gap-y-2 border-t py-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
                    <dt className="text-xl font-medium">{about}</dt>
                    <dd className="max-w-[60ch] text-lede text-muted-foreground">{what}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          <section className="ground-raised gutter py-20 sm:py-32">
            <div className="mx-auto grid max-w-7xl gap-x-16 gap-y-20 lg:grid-cols-2">
              <div>
                <h2 className="font-heading font-medium text-title">What it does not do</h2>
                <ul className="mt-10 grid gap-6">
                  {not.map((one) => (
                    <li key={one} className="max-w-[56ch] border-t pt-6 text-lede">
                      {one}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="font-heading font-medium text-title">Questions</h2>
                <dl className="mt-10 grid gap-6">
                  {asks.map(({ ask, tell }) => (
                    <div key={ask} className="max-w-[56ch] border-t pt-6">
                      <dt className="text-xl font-medium">{ask}</dt>
                      <dd className="mt-3 text-lede text-muted-foreground">{tell}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </section>

          <section className="gutter pt-20 sm:pt-32">
            <div className="mx-auto max-w-7xl">
              <h2 className="font-heading font-medium text-title">The features used here</h2>
              <ul className="mt-10 grid gap-x-16 sm:grid-cols-2">
                {features.flatMap((one) => feature(one) ?? []).map((one) => (
                  <li key={one.slug} className="border-t py-6">
                    <Link href={`/features/${one.slug}`} className="text-xl font-medium underline-offset-4 hover:underline">
                      {one.name}
                    </Link>
                    <p className="mt-2 text-muted-foreground">{one.line}</p>
                  </li>
                ))}
              </ul>
              <Link href={`/guides/${next.slug}`} className="group mt-16 flex items-center justify-between gap-6 border-y py-10 outline-none focus-visible:ring-2 focus-visible:ring-ring sm:py-14">
                <span className="font-heading font-medium text-title">
                  <span className="sr-only">Next guide: </span>
                  {next.name}
                </span>
                <ArrowRight aria-hidden className="size-10 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:translate-x-3 motion-reduce:transition-none sm:size-16" />
              </Link>
            </div>
          </section>

          <div className="gutter py-24 sm:py-36">
            <div data-rise className="mx-auto flex max-w-7xl flex-col items-start gap-8 sm:flex-row sm:items-center">
              <Cue mood="ready" className="size-24" />
              <Command />
            </div>
          </div>
        </Reveal>
      </main>
      <SiteFooter />
    </>
  );
}
