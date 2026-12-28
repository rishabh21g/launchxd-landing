import { FeatureLink } from "@/components/features/feature-link";
import { Frame } from "@/components/features/frame";
import type { Feature } from "@/lib/features";
import { cn } from "@/lib/utils";

/** Pictures that drive in from the edges of the window, one side then the other. */
export function GroupChange({ features }: { features: Feature[] }) {
  return (
    <ul className="grid gap-20 lg:gap-32">
      {features.map((feature, i) => {
        const right = i % 2 === 0;
        return (
          <li key={feature.slug} className={cn("relative grid items-center gap-7 lg:gap-0", right ? "lg:grid-cols-[2fr_3fr]" : "lg:grid-cols-[3fr_2fr]")}>
            <div data-slide={right ? "right" : "left"} className={cn(right && "lg:order-2")}>
              <Frame slug={feature.slug} className={cn("rounded-none", right ? "lg:rounded-l-xl" : "lg:rounded-r-xl")} />
            </div>
            <div className="gutter">
              <h3 className="font-heading font-medium text-title">
                <FeatureLink feature={feature} />
              </h3>
              <p className="mt-5 max-w-[34ch] text-lede text-muted-foreground">{feature.line}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
