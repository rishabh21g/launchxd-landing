import type { ReactNode } from "react";
import { FeatureLink } from "@/components/features/feature-link";
import { Frame } from "@/components/features/frame";
import { feature as published, type Feature } from "@/lib/features";

/** A picture, a name and one line. A feature that is not out yet has no page, so its name is no link. */
export function Tile({ picture, name, line }: { picture: ReactNode; name: ReactNode; line: string }) {
  return (
    <li data-rise className="relative">
      {picture}
      <h3 className="mt-5 font-heading font-medium text-2xl leading-tight tracking-[-0.015em] sm:text-3xl">{name}</h3>
      <p className="mt-2 max-w-[48ch] text-muted-foreground">{line}</p>
    </li>
  );
}

export const FeatureTile = ({ feature }: { feature: Feature }) => (
  <Tile picture={<Frame slug={feature.slug} />} name={published(feature.slug) ? <FeatureLink feature={feature} /> : feature.name} line={feature.line} />
);
