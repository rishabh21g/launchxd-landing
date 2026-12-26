import { Agents } from "@/components/sections/agents";
import { Cut } from "@/components/sections/cut";
import { Films } from "@/components/sections/films";
import { Opening } from "@/components/sections/opening";
import { Point } from "@/components/sections/point";
import { Questions } from "@/components/sections/questions";
import { Start } from "@/components/sections/start";
import { Studio } from "@/components/sections/studio";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { TimelineNav } from "@/components/timeline-nav";
import { InfiniteMarquee } from "@/components/wensity/infinite-marquee";
import { SITE } from "@/lib/site";

const MAKES = ["Launch trailers", "Podcast clips", "Captions", "Talking heads", "Motion graphics", "Kinetic type", "Sound design", "Filler-word cuts", "Style matching"];

const APP = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: SITE.name,
  description: SITE.description,
  applicationCategory: "MultimediaApplication",
  operatingSystem: "macOS, Linux",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  url: SITE.url,
  sameAs: [SITE.repo, SITE.npm],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(APP) }} />
      <SiteHeader />
      <main>
        <Opening />
        <InfiniteMarquee
          speed={60}
          gap="gap-14"
          className="border-y py-6"
          items={MAKES.map((make) => (
            <span key={make} className="font-serif text-2xl text-foreground/80 italic sm:text-3xl">
              {make}
            </span>
          ))}
        />
        <Point />
        <Cut />
        <Studio />
        <Films />
        <Agents />
        <Start />
        <Questions />
      </main>
      <SiteFooter />
      <TimelineNav />
    </>
  );
}
