import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { Agents } from "@/components/sections/agents";
import { Compare } from "@/components/sections/compare";
import { Cut } from "@/components/sections/cut";
import { Films } from "@/components/sections/films";
import { Making } from "@/components/sections/making";
import { Opening } from "@/components/sections/opening";
import { Point } from "@/components/sections/point";
import { Questions } from "@/components/sections/questions";
import { Start } from "@/components/sections/start";
import { Tour } from "@/components/sections/tour";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { homeSchema } from "@/lib/schema";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <JsonLd data={homeSchema()} />
      <SiteHeader />
      <main className="overflow-x-clip">
        <Opening />
        <Making />
        <Point />
        <Cut />
        <Films />
        <Agents />
        <Tour />
        <Compare />
        <Questions />
        <Start />
      </main>
      <SiteFooter />
    </>
  );
}
