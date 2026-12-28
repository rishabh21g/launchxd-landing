import type { ReactNode } from "react";
import { Art } from "./parts";

/** The frame of a page of the app: one bar with its name and what can be done, then its content. */
export function Page({ icon, title, tabs, actions, children }: { icon: string; title: string; tabs?: ReactNode; actions?: ReactNode; children: ReactNode }) {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex h-16 shrink-0 items-center gap-3 overflow-hidden border-b px-4 @3xl:px-6">
        <Art name={icon} className="size-6" />
        <span className="text-sm font-medium max-@3xl:hidden">{title}</span>
        {tabs && <div className="@3xl:ml-4">{tabs}</div>}
        {actions && <div className="ml-auto flex shrink-0 gap-2 max-@md:hidden">{actions}</div>}
      </div>
      <div className="min-h-0 flex-1 overflow-hidden p-4 @3xl:p-6">{children}</div>
    </div>
  );
}
