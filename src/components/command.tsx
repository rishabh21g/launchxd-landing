import { CopyButton } from "@/components/arc/copy-button/copy-button";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

/** The command that starts everything, ready to copy. */
export function Command({ size = "md", command = SITE.command, iconOnly, className }: { size?: "md" | "lg"; command?: string; iconOnly?: boolean; className?: string }) {
  return (
    <div
      className={cn(
        "inline-flex max-w-full items-center rounded-xl border bg-card font-mono text-foreground",
        size === "lg" ? "gap-6 py-4 pr-4 pl-6 text-xl sm:text-3xl" : "gap-4 py-1.5 pr-1.5 pl-4 text-sm",
        className,
      )}
    >
      <code className="whitespace-nowrap">{command}</code>
      <CopyButton value={command} label="Copy" iconOnly={iconOnly} />
    </div>
  );
}
