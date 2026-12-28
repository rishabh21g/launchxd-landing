import type { Metadata } from "next";
import type { ComponentType } from "react";
import { JsonLd } from "@/components/json-ld";
import { Cue } from "@/components/cue/cue";
import { GroupChange } from "@/components/features/group-change";
import { GroupEdit } from "@/components/features/group-edit";
import { GroupFinish } from "@/components/features/group-finish";
import { GroupIndex } from "@/components/features/group-index";
import { GroupMake } from "@/components/features/group-make";
import { GroupRun } from "@/components/features/group-run";
import { LOOKS } from "@/components/features/looks";
import { Reveal } from "@/components/features/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { GooeyTextReveal } from "@/components/ui/gooey-text-reveal";
import { ComingNext } from "@/components/features/coming-next";
import { FEATURES, GROUPS, type Feature, type Group } from "@/lib/features";
import { featuresSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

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

const LISTS: Record<Group, ComponentType<{ features: Feature[] }>> = {
  make: GroupMake,
  edit: GroupEdit,
  change: GroupChange,
  finish: GroupFinish,
  plan: GroupMake,
  run: GroupRun,
};

export default function Features() {
  return (
    <>
      <JsonLd data={featuresSchema()} />
      <SiteHeader mood="showing" />
      <main>
        <Reveal>
          <section className="gutter flex min-h-[78svh] flex-col justify-end pt-36 pb-16 sm:pb-24">
            <div className="mx-auto flex w-full max-w-7xl flex-col-reverse gap-10 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 data-title className="max-w-[9ch] text-[clamp(3.25rem,10vw,9.5rem)] font-heading font-medium leading-[0.96] tracking-[-0.03em]">
                  Everything it can do
                </h1>
                <p data-rise className="mt-7 text-lede text-muted-foreground">
                  {FEATURES.length} things, from the first sentence to the file you post.
                </p>
              </div>
              <div data-pop className="shrink-0">
                <Cue mood="showing" className="size-32 sm:size-44 lg:size-72" />
              </div>
            </div>
          </section>

          <div className="relative">
            {GROUPS.map(({ id, name, line }) => {
              const { ground, mood } = LOOKS[id];
              const List = LISTS[id];
              return (
                <section key={id} id={id} className={cn("overflow-x-clip py-24 sm:py-36", ground)}>
                  <div className="gutter">
                    <div className="mx-auto mb-14 flex max-w-7xl items-end justify-between gap-8 sm:mb-20">
                      <div>
                        <GooeyTextReveal mode="scroll">
                          <h2 className="font-heading font-medium text-display">
                            {name}
                          </h2>
                        </GooeyTextReveal>
                        <p className="mt-4 text-lede text-muted-foreground">{line}</p>
                      </div>
                      <Cue mood={mood} className="size-20 shrink-0 sm:size-32" />
                    </div>
                  </div>
                  {/* the pictures of this group reach the edges of the window */}
                  <div className={cn(id !== "change" && "gutter")}>
                    <div className={cn(id !== "change" && "mx-auto max-w-7xl")}>
                      <List features={FEATURES.filter((feature) => feature.group === id)} />
                    </div>
                  </div>
                </section>
              );
            })}
            <ComingNext />
            <GroupIndex />
          </div>
        </Reveal>
      </main>
      <div className="pt-24">
        <SiteFooter />
      </div>
    </>
  );
}
