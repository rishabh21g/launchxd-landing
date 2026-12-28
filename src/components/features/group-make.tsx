"use client";

import { useState } from "react";
import { FeatureLink } from "@/components/features/feature-link";
import { Frame, SwapFrame } from "@/components/features/frame";
import type { Feature } from "@/lib/features";
import { cn } from "@/lib/utils";

/** One large screen, and the names beside it that change what is on it. On touch each name has its own. */
export function GroupMake({ features }: { features: Feature[] }) {
  const [now, setNow] = useState(features[0].slug);
  return (
    <div className="lg:pointer-fine:grid lg:pointer-fine:grid-cols-[1.55fr_1fr] lg:pointer-fine:items-start lg:pointer-fine:gap-14">
      <div data-rise className="top-24 hidden lg:pointer-fine:sticky lg:pointer-fine:block">
        <SwapFrame slug={now} />
      </div>
      <ul className="grid gap-16 lg:pointer-fine:gap-0">
        {features.map((feature) => (
          <li
            key={feature.slug}
            data-rise
            onPointerEnter={() => setNow(feature.slug)}
            onFocus={() => setNow(feature.slug)}
            className="group relative lg:pointer-fine:border-b lg:pointer-fine:py-6 lg:pointer-fine:first:pt-0"
          >
            <Frame slug={feature.slug} className="mb-6 lg:pointer-fine:hidden" />
            <h3
              className={cn(
                "text-3xl font-heading font-medium leading-[1.08] tracking-[-0.02em] transition-colors",
                now !== feature.slug && "lg:pointer-fine:text-muted-foreground",
              )}
            >
              <FeatureLink feature={feature} />
            </h3>
            <p className="mt-2.5 max-w-[44ch] text-muted-foreground">{feature.line}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
