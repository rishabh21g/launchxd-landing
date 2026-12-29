import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Command } from "@/components/command";
import { CopyButton } from "@/components/copy-button";
import { Viewfinder } from "@/components/brand";
import { Cue } from "@/components/cue/cue";
import { Frame } from "@/components/features/frame";
import { LOOKS } from "@/components/features/looks";
import { JsonLd } from "@/components/json-ld";
import { Reveal } from "@/components/features/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { feature as find, FEATURES } from "@/lib/features";
import { guidesWith } from "@/lib/guides";
import { FILMS, still, type Film } from "@/lib/films";
import { featureSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

/** Every page is built ahead and links fetch it whole, so there is no shared shell to stream, and an unknown name is a real 404. */
export const instant = false;

export function generateStaticParams() {
  return FEATURES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/features/[slug]">): Promise<Metadata> {
  const feature = find((await params).slug);
  if (!feature) notFound();
  const url = `/features/${feature.slug}`;
  const card = { title: `${feature.name} | ${SITE.name} AI video editor`, description: `${feature.line} ${feature.points[0]}` };
  return {
    ...card,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: SITE.name, url, ...card },
    twitter: { card: "summary_large_image", ...card },
  };
}

function Say({ say }: { say: string }) {
  const command = say.startsWith("npx");
  return (
    <div>
      <h2 className="text-lede text-muted-foreground">{command ? "Run this in a terminal" : "Type this in the chat"}</h2>
      <div className="mt-5 flex flex-wrap items-end justify-between gap-6 border-b-2 border-foreground pb-6">
        <p data-typed className={cn("max-w-[34ch] text-[clamp(1.5rem,3vw,2.625rem)] leading-[1.2] font-medium tracking-[-0.02em]", command && "font-mono")}>
          {say}
        </p>
        <CopyButton value={say} of="it" />
      </div>
    </div>
  );
}

function Made({ film }: { film: Film }) {
  return (
    <section className="gutter pt-24 sm:pt-36">
      <a
        href={film.link}
        target="_blank"
        rel="noreferrer"
        className="group mx-auto grid max-w-7xl gap-8 rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-8 focus-visible:ring-offset-background lg:grid-cols-[3fr_2fr] lg:items-end lg:gap-14"
      >
        <span data-rise className={cn("relative block p-4", film.square ? "aspect-square max-w-xl" : "aspect-video")}>
          <Viewfinder className="transition-transform duration-500 group-hover:scale-[1.025] motion-reduce:transition-none" />
          <span className="relative block size-full overflow-hidden rounded-md">
            <Image src={still(film.slug)} alt="" fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
          </span>
        </span>
        <div>
          <h2 className="font-heading font-medium text-title">
            {film.name}
          </h2>
          <span className="mt-4 block text-lede text-muted-foreground">
            {film.kind} made with {SITE.name}, {film.seconds} seconds.
          </span>
          <span className="mt-6 inline-block underline underline-offset-4 group-hover:decoration-2">Watch it</span>
        </div>
      </a>
    </section>
  );
}

export default async function FeaturePage({ params }: PageProps<"/features/[slug]">) {
  const { slug } = await params;
  const at = FEATURES.findIndex((feature) => feature.slug === slug);
  if (at < 0) notFound();
  const feature = FEATURES[at];
  const previous = FEATURES.at(at - 1)!;
  const next = FEATURES[(at + 1) % FEATURES.length];
  const film = FILMS.find((one) => one.slug === feature.film);
  const guides = guidesWith(feature.slug);
  const { ground, mood } = LOOKS[feature.group];

  return (
    <>
      <JsonLd data={featureSchema(feature)} />
      <SiteHeader mood={mood} />
      <main>
        <Reveal>
          <section className="gutter pt-36 pb-[calc(min(24vw,19rem)+3.5rem)] sm:pt-44">
            <div className="mx-auto flex max-w-7xl flex-col-reverse gap-8 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 data-title className="max-w-[13ch] font-heading font-medium text-display">
                  {feature.name}
                </h1>
                <p data-rise className="mt-6 max-w-[44ch] text-lede text-muted-foreground">
                  {feature.line}
                </p>
              </div>
              <div data-pop className="shrink-0">
                <Cue mood={mood} className="size-24 sm:size-36 lg:size-52" />
              </div>
            </div>
          </section>

          <section className={cn("relative flow-root", ground)}>
            <div className="gutter relative">
              <div data-rise className="mx-auto -mt-[min(24vw,19rem)] max-w-6xl">
                <Frame playable slug={feature.slug} className="rounded-xl" />
              </div>

              <ul className="mx-auto grid max-w-7xl gap-14 py-24 sm:gap-24 sm:py-40">
                {feature.points.map((point, i) => (
                  <li
                    key={point}
                    className={cn("max-w-[24ch] text-[clamp(1.75rem,3.8vw,3.5rem)] leading-[1.12] font-medium tracking-[-0.03em]", i === 1 && "lg:ml-[22%]", i === 2 && "lg:ml-[44%]")}
                  >
                    <p data-lit>{point}</p>
                  </li>
                ))}
              </ul>

              {(feature.say || feature.note) && (
                <div className="mx-auto grid max-w-7xl gap-10 pb-24 sm:pb-36">
                  {feature.say && <Say say={feature.say} />}
                  {feature.note && <p className="max-w-[60ch] text-lede">{feature.note}</p>}
                </div>
              )}
            </div>
          </section>

          {film && <Made film={film} />}

          <nav aria-label="More features" className="gutter pt-24 sm:pt-36">
            <div className="mx-auto max-w-7xl">
              <Link href={`/features/${next.slug}`} prefetch className="group flex items-center justify-between gap-6 border-y py-10 outline-none focus-visible:ring-2 focus-visible:ring-ring sm:py-14">
                <span className="font-heading font-medium text-title">
                  <span className="sr-only">Next: </span>
                  {next.name}
                </span>
                <ArrowRight aria-hidden className="size-10 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:translate-x-3 motion-reduce:transition-none sm:size-16" />
              </Link>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-x-10 gap-y-4">
                <Link href={`/features/${previous.slug}`} prefetch className="flex items-center gap-2.5 hover:underline hover:underline-offset-4">
                  <ArrowLeft aria-hidden className="size-4 shrink-0" />
                  <span>
                    <span className="sr-only">Previous: </span>
                    {previous.name}
                  </span>
                </Link>
                <Link href={`/features#${feature.group}`} className="underline underline-offset-4 hover:decoration-2">
                  All features
                </Link>
              </div>
              {guides.length > 0 && (
                <p className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-muted-foreground">
                  Guides:
                  {guides.map(({ slug, name }) => (
                    <Link key={slug} href={`/guides/${slug}`} className="text-foreground underline underline-offset-4 hover:decoration-2">
                      {name}
                    </Link>
                  ))}
                </p>
              )}
            </div>
          </nav>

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
