import Link from "next/link";
import { Heading, LINK } from "@/components/brand";
import { Comparison } from "@/components/comparison";
import { CHECKED } from "@/lib/compare";

export function Compare() {
  return (
    <section id="compare" className="gutter section">
      <div className="mx-auto max-w-7xl">
        <Heading title="Side by side" line="Where LaunchXd fits, and where another tool is the better pick." className="mb-8" />
        <Comparison />
        <p className="mt-8 text-sm text-muted-foreground">
          From each product&apos;s own pages, {CHECKED}.{" "}
          <Link href="/compare" className={LINK}>
            Sources, and when to pick each
          </Link>
        </p>
      </div>
    </section>
  );
}
