import Link from "next/link";
import { Accent } from "@/components/brand";
import { Comparison } from "@/components/comparison";
import { GooeyTextReveal } from "@/components/ui/gooey-text-reveal";
import { CHECKED } from "@/lib/compare";

export function Compare() {
  return (
    <section id="compare" className="ground-paper py-24 sm:py-36">
      <div className="gutter">
        <div className="mx-auto max-w-7xl">
          <GooeyTextReveal mode="scroll">
            <h2 className="text-title font-medium">
              Side by <Accent>side</Accent>
            </h2>
          </GooeyTextReveal>
          <p className="mt-4 mb-10 max-w-[46ch] text-lede text-muted-foreground sm:mb-14">Where LaunchXd fits, and where another tool is the better pick.</p>
          <Comparison />
          <p className="mt-8 text-sm text-muted-foreground">
            From each product&apos;s own pages, {CHECKED}.{" "}
            <Link href="/compare" className="text-foreground underline underline-offset-4">
              Sources, and when to pick each
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
