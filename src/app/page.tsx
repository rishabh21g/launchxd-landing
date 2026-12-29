import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { Agents } from "@/components/sections/agents";
import { Compare } from "@/components/sections/compare";
import { Cut } from "@/components/sections/cut";
import { Films } from "@/components/sections/films";
import { Making } from "@/components/sections/making";
import { Opening } from "@/components/sections/opening";
import { Point } from "@/components/sections/point";
import { Pricing } from "@/components/sections/pricing";
import { Questions } from "@/components/sections/questions";
import { Start } from "@/components/sections/start";
import { Story } from "@/components/sections/story";
import { Tour } from "@/components/sections/tour";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TimelineNav } from "@/components/timeline-nav";
import { InfiniteMarquee } from "@/components/wensity/infinite-marquee";
import { homeSchema } from "@/lib/schema";

const MAKES = ["Launch trailers", "Podcast clips", "Captions", "Talking heads", "Motion graphics", "Kinetic type", "Sound design", "Filler-word cuts", "Style matching"];

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <JsonLd data={homeSchema()} />
      <SiteHeader />
      <main className="overflow-x-clip">
        <Opening />
        <Story />
        <Making />
        <InfiniteMarquee
          speed={60}
          gap="gap-14"
          className="border-y py-6"
          items={MAKES.map((make) => (
            <span key={make} className="font-heading font-medium text-2xl text-foreground/80 sm:text-3xl">
              {make}
            </span>
          ))}
        />
        <Cut />
        <Point />
        <Films />
        <Agents />
        <Tour />
        <Compare />
        <Pricing />
        <Questions />
        <Start />
      </main>
      <SiteFooter />
      <TimelineNav />
    </>
  );
}
