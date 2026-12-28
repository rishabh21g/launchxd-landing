import type { ComponentType } from "react";
import { cn } from "@/lib/utils";
import { CalendarView } from "./calendar";
import { CreatorsView, IdeasView, PatternView, TrendingView } from "./discover";
import { Fit } from "./fit";
import { HomeView } from "./home";
import { LibraryView } from "./library";
import { Art, Mark } from "./parts";
import { WorkspaceView } from "./workspace";

const PLACES = ["home", "projects", "discover", "calendar", "library", "workspace"];

const VIEWS = {
  home: { place: "home", View: HomeView },
  trending: { place: "discover", View: TrendingView },
  creators: { place: "discover", View: CreatorsView },
  pattern: { place: "discover", View: PatternView },
  ideas: { place: "workspace", View: IdeasView },
  calendar: { place: "calendar", View: CalendarView },
  library: { place: "library", View: LibraryView },
  workspace: { place: "workspace", View: WorkspaceView },
} satisfies Record<string, { place: string; View: ComponentType }>;
export type View = keyof typeof VIEWS;

/** The app: the rail with its places, and one page of it. */
export function AppWindow({ view, small, className }: { view: View; small?: number; className?: string }) {
  const { place, View } = VIEWS[view];
  return (
    <Fit small={small} className={className}>
      <div className="relative flex h-full">
        <div className="flex w-16 shrink-0 flex-col items-center gap-1 border-r pt-5 max-@3xl:hidden">
          <Mark className="mb-5" />
          {PLACES.map((name) => (
            <span key={name} className={cn("grid size-10 place-items-center rounded-lg", name === place && "bg-accent")}>
              <Art name={name} />
            </span>
          ))}
        </div>
        <div className="@container relative min-w-0 flex-1">
          <View />
        </div>
      </div>
    </Fit>
  );
}
