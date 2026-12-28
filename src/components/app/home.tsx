import { ArrowUp, Link, Plus, SlidersHorizontal } from "lucide-react";
import Image from "next/image";
import { FILMS, still } from "@/lib/films";
import { Card, Choices, Press } from "./parts";

const RECENT = ["traxy", "homy", "jellykit", "godraw", "contextdev"].flatMap((slug) => FILMS.filter((film) => film.slug === slug));

/** Where work begins: the box, what is set once behind Options, and what there is to start from. */
export function HomeView() {
  return (
    <div className="flex h-full flex-col overflow-hidden">
      <div className="mx-auto w-full max-w-3xl shrink-0 px-4 pt-10 @2xl:px-6 @2xl:pt-[4.5rem]">
        <p className="mb-5 text-center font-heading font-medium text-3xl leading-tight tracking-[-0.015em] @2xl:text-[2.5rem]">What are you launching?</p>
        <Choices all={["Make a film", "Edit my video"]} now="Make a film" className="mb-6 justify-center" />
        <div className="rounded-3xl bg-muted">
          <p className="min-h-24 px-6 pt-6 text-base leading-7 @2xl:min-h-27 @2xl:text-lg">A 20-second launch film for our tab manager. Open on the problem.</p>
          <div className="flex items-center gap-1 p-3">
            <Press icon>
              <Plus />
            </Press>
            <Press className="@max-2xl:hidden">LaunchXd</Press>
            <Press className="ml-auto px-2.5">
              <SlidersHorizontal /> <span className="@max-2xl:hidden">16:9, about 20 s</span>
              <span className="@2xl:hidden">Options</span>
            </Press>
            <Press face="white" className="h-9 px-4 text-sm">
              Create film <ArrowUp />
            </Press>
          </div>
        </div>
        <div className="mt-5 flex justify-center gap-2">
          <Press face="fill" className="@max-2xl:hidden">
            New feature
          </Press>
          <Press face="fill" className="@max-2xl:hidden">
            Update
          </Press>
          <Press face="fill">
            <Link /> Like a post I love
          </Press>
        </div>
      </div>
      <div className="mt-10 min-h-0 flex-1 @2xl:mt-12">
        <div className="mb-2.5 flex items-center justify-between px-4 @2xl:px-6">
          <Choices all={["Trending", "Ideas", "Recent"]} now="Recent" />
          <Press>See all</Press>
        </div>
        <div className="flex gap-4 px-4 @2xl:px-6">
          {RECENT.map(({ slug, name, kind }) => (
            <Card key={slug} className="w-72 shrink-0">
              <span className="relative block aspect-video">
                <Image src={still(slug)} alt="" fill sizes="18rem" draggable={false} className="object-cover" />
              </span>
              <span className="block px-4 py-3.5">
                <span className="block text-sm font-medium">{name}</span>
                <span className="mt-1 block text-xs text-muted-foreground">{kind}</span>
              </span>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
