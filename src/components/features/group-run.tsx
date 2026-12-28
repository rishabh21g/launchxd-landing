import { FeatureLink } from "@/components/features/feature-link";
import { Frame } from "@/components/features/frame";
import type { Feature } from "@/lib/features";
import { cn } from "@/lib/utils";

const PLACES = ["lg:col-span-12 lg:grid-cols-[2fr_1fr] lg:items-end lg:gap-12", "lg:col-span-5 lg:self-end", "lg:col-span-7"];

/** One wide picture, then two of unequal width under it. */
export function GroupRun({ features }: { features: Feature[] }) {
  return (
    <ul className="grid gap-x-12 gap-y-20 lg:grid-cols-12 lg:gap-y-28">
      {features.map((feature, i) => (
        <li key={feature.slug} data-rise className={cn("relative grid gap-6", PLACES[i])}>
          <Frame slug={feature.slug} />
          <div>
            <h3 className="text-[clamp(2rem,3.6vw,3.5rem)] font-heading font-medium leading-[1.04] tracking-[-0.022em]">
              <FeatureLink feature={feature} />
            </h3>
            <p className="mt-4 max-w-[40ch] text-lede text-muted-foreground">{feature.line}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
