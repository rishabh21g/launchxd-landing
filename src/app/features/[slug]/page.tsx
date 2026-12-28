import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Command } from "@/components/command";
import { CopyButton } from "@/components/copy-button";
import { PlayedFrame } from "@/components/features/frame";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { feature as find, FEATURES } from "@/lib/features";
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
      <h2 className="text-sm text-muted-foreground">{command ? "Run this in a terminal" : "Type this in the chat"}</h2>
      <div className="mt-3 flex items-end justify-between gap-4 rounded-2xl bg-muted p-3 pl-5">
        <p className={cn("max-w-[60ch] py-1.5 leading-7", (command || say.startsWith("/")) && "font-mono text-sm")}>{say}</p>
        <CopyButton value={say} of="it" variant="secondary" />
      </div>
    </div>
  );
}

function Made({ film }: { film: Film }) {
  return (
    <a href={film.link} target="_blank" rel="noreferrer" className="focus-ring group grid items-center gap-x-8 gap-y-5 rounded-xl sm:grid-cols-2">
      <span className={cn("relative block overflow-hidden rounded-xl bg-card", film.square ? "aspect-square" : "aspect-video")}>
        <Image src={still(film.slug)} alt="" fill sizes="(min-width: 640px) 32rem, 100vw" className="object-cover" />
      </span>
      <span>
        <span className="block font-serif text-2xl">{film.name}</span>
        <span className="mt-2 block text-muted-foreground">
          {film.kind} made with {SITE.name}, {film.seconds} seconds.
        </span>
        <span className="mt-4 inline-block text-sm underline decoration-border-strong underline-offset-4 group-hover:decoration-current">Watch it</span>
      </span>
    </a>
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
  const link = "focus-ring flex min-h-11 items-center gap-2.5 rounded-md text-muted-foreground hover:text-foreground";

  return (
    <>
      <JsonLd data={featureSchema(feature)} />
      <SiteHeader />
      <main className="gutter">
        <div className="mx-auto max-w-5xl">
          <div className="pt-[clamp(3rem,6vw,5rem)] pb-10 sm:pb-14">
            <Link href={`/features#${feature.group}`} className={cn(link, "mb-6 w-fit text-sm")}>
              <ArrowLeft aria-hidden className="size-4" /> All features
            </Link>
            <h1 className="max-w-[18ch] font-serif text-display">{feature.name}</h1>
            <p className="mt-5 max-w-[52ch] text-lede text-muted-foreground">{feature.line}</p>
          </div>

          <PlayedFrame slug={feature.slug} />

          <ul className="mt-14 grid gap-x-10 gap-y-6 sm:mt-20 sm:grid-cols-2 lg:grid-cols-3">
            {feature.points.map((point) => (
              <li key={point} className="leading-7 text-pretty">
                {point}
              </li>
            ))}
          </ul>

          {(feature.say || feature.note) && (
            <div className="mt-14 grid gap-6 sm:mt-20">
              {feature.say && <Say say={feature.say} />}
              {feature.note && <p className="max-w-[66ch] text-sm leading-6 text-muted-foreground">{feature.note}</p>}
            </div>
          )}

          {film && (
            <div className="mt-20 sm:mt-28">
              <Made film={film} />
            </div>
          )}

          <nav aria-label="More features" className="mt-20 flex flex-wrap justify-between gap-x-10 gap-y-2 border-t pt-6 sm:mt-28">
            <Link href={`/features/${previous.slug}`} className={link}>
              <ArrowLeft aria-hidden className="size-4 shrink-0" />
              <span>
                <span className="sr-only">Previous: </span>
                {previous.name}
              </span>
            </Link>
            <Link href={`/features/${next.slug}`} className={link}>
              <span>
                <span className="sr-only">Next: </span>
                {next.name}
              </span>
              <ArrowRight aria-hidden className="size-4 shrink-0" />
            </Link>
          </nav>

          <div className="flex justify-center pt-20 sm:pt-28">
            <Command />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
