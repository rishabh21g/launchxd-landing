import { FeatureTile } from "@/components/features/tile";
import { GooeyTextReveal } from "@/components/ui/gooey-text-reveal";
import { COMING } from "@/lib/features";

/** What comes with Pro, apart from the rest. At its release there is nothing in it, and it goes. */
export function ComingNext() {
  if (!COMING.length) return null;
  return (
    <section id="coming" className="ground-raised gutter py-24 sm:py-36">
      <div className="mx-auto max-w-7xl">
        <GooeyTextReveal mode="scroll">
          <h2 className="font-heading font-medium text-display">Coming next</h2>
        </GooeyTextReveal>
        <p className="mt-4 mb-14 text-lede text-muted-foreground sm:mb-20">Being finished for LaunchXd Pro, an app of its own. You cannot use these yet.</p>
        <ul className="grid gap-x-12 gap-y-16 lg:grid-cols-2">
          {COMING.map((feature) => (
            <FeatureTile key={feature.slug} feature={feature} />
          ))}
        </ul>
      </div>
    </section>
  );
}
