import Link from "next/link";
import { Comparison } from "@/components/comparison";
import { GooeyTextReveal } from "@/components/ui/gooey-text-reveal";
import { CHECKED } from "@/lib/compare";

export function Compare() {
  return (
    <section id="compare" className="ground-ink py-24 sm:py-36">
      <div className="gutter">
        <div className="mx-auto max-w-7xl">
          <GooeyTextReveal mode="scroll">
            <h2 className="font-heading font-medium text-title">
              Side by side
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
