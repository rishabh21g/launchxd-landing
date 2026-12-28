import { CopyButton } from "@/components/copy-button";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

/** The command that starts everything, in the app's own box: the words, and the one white action. */
export function Command({ command = SITE.command, className }: { command?: string; className?: string }) {
  return (
    <div className={cn("flex w-full max-w-md items-center justify-between gap-4 rounded-2xl bg-muted py-2.5 pr-2.5 pl-5", className)}>
      <code className="min-w-0 truncate font-mono text-sm select-all sm:text-base">{command}</code>
      <CopyButton value={command} of={command} />
    </div>
  );
}
