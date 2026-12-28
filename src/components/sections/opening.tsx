import { AppWindow } from "@/components/app/window";
import { WINDOW } from "@/components/brand";
import { Command } from "@/components/command";
import { Preview } from "@/components/preview";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SITE } from "@/lib/site";

/** The headline, one line, the command, and then the app itself. */
export function Opening() {
  return (
    <section id="opening" className="gutter pt-[clamp(4rem,9vw,7.5rem)]">
      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        <h1 className="font-serif text-display">Your agentic AI video editor</h1>
        <p className="mt-5 max-w-[46ch] text-lede text-balance text-muted-foreground">Describe a launch film, or bring your own video. Then point at anything to change it.</p>
        <Tabs defaultValue="browser" className="mt-9 w-full items-center gap-3">
          <TabsList aria-label="Where it runs">
            <TabsTrigger value="browser">Browser</TabsTrigger>
            <TabsTrigger value="mac">Mac app</TabsTrigger>
          </TabsList>
          <TabsContent value="browser" className="flex w-full justify-center">
            <Command />
          </TabsContent>
          <TabsContent value="mac" className="flex w-full justify-center">
            <Command command={SITE.macCommand} />
          </TabsContent>
        </Tabs>
      </div>
      <p className="sr-only">LaunchXd opens on one box: say what you are launching, or edit a video you have. Your films are below it.</p>
      <AppWindow view="home" className={`${WINDOW} mx-auto mt-[clamp(3rem,6vw,5rem)] max-w-7xl`} />
      <Preview />
    </section>
  );
}
