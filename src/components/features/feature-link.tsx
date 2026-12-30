import Link from "next/link";
import { Badge } from "@/components/app/parts";
import type { Feature } from "@/lib/features";
import { cn } from "@/lib/utils";

/** A feature's name, linked to its page, and marked when it is only in Pro. The link covers the nearest `relative` parent. */
export function FeatureLink({ feature, className }: { feature: Feature; className?: string }) {
  return (
    <>
      <Link
        href={`/features/${feature.slug}`}
        prefetch
        className={cn(
          "decoration-[0.05em] underline-offset-[0.14em] outline-none after:absolute after:inset-0 after:z-10 after:rounded-lg hover:underline focus-visible:after:ring-2 focus-visible:after:ring-ring",
          className,
        )}
      >
        {feature.name}
      </Link>
      {feature.soon && <Badge className="ml-3 h-6 px-2 align-middle font-sans text-sm tracking-normal text-foreground">Pro</Badge>}
    </>
  );
}
