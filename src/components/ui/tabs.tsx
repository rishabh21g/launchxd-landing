"use client";

import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import { cn } from "@/lib/utils";

/** The app's tabs: words in a row, and one soft fill that slides to the chosen one. */
function Tabs({ className, ...props }: TabsPrimitive.Root.Props) {
  return <TabsPrimitive.Root data-slot="tabs" className={cn("flex flex-col", className)} {...props} />;
}

function TabsList({ className, children, ...props }: TabsPrimitive.List.Props) {
  return (
    <TabsPrimitive.List data-slot="tabs-list" className={cn("relative isolate flex w-fit max-w-full items-center gap-0.5", className)} {...props}>
      {children}
      {/* `renderBeforeHydration` places it at once, so nothing jumps */}
      <TabsPrimitive.Indicator
        renderBeforeHydration
        className="absolute top-0 left-0 -z-1 h-(--active-tab-height) w-(--active-tab-width) translate-x-(--active-tab-left) translate-y-(--active-tab-top) rounded-lg bg-fill-strong transition-[translate,width] duration-(--motion-slide) ease-(--ease)"
      />
    </TabsPrimitive.List>
  );
}

function TabsTrigger({ className, ...props }: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      data-slot="tabs-trigger"
      className={cn(
        "focus-ring inline-flex h-9 shrink-0 cursor-pointer touch-manipulation items-center justify-center gap-2 rounded-lg px-3.5 text-sm font-medium tracking-[-0.01em] whitespace-nowrap text-muted-foreground transition-colors duration-(--motion-press) select-none hover:text-foreground data-active:text-foreground pointer-coarse:h-11 [&_svg]:size-4 [&_svg]:shrink-0",
        className,
      )}
      {...props}
    />
  );
}

function TabsContent({ className, ...props }: TabsPrimitive.Panel.Props) {
  return <TabsPrimitive.Panel data-slot="tabs-content" className={cn("focus-ring min-w-0 rounded-lg", className)} {...props} />;
}

export { Tabs, TabsList, TabsTrigger, TabsContent };
