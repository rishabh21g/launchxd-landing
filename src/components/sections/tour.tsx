"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { AppWindow, type View } from "@/components/app/window";
import { Heading, WINDOW } from "@/components/brand";
import { VideoEditor } from "@/components/editor/video-editor";
import { Preview } from "@/components/preview";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RELEASED } from "@/lib/release";

type Now = View | "editor";
const VIEWS: { view: Now; name: string; line: string }[] = [
  { view: "trending", name: "Trends", line: "Posts that did better than is usual for whoever made them." },
  { view: "creators", name: "Creators", line: "People worth following in your field, found on public pages." },
  { view: "pattern", name: "Patterns", line: "Why a post works: its hook, its beats and its pace. Never its words or pictures." },
  { view: "calendar", name: "Calendar", line: "Plan every channel. LaunchXd prepares the post and reminds you. You post it." },
  { view: "library", name: "Library", line: "Sounds, pictures and 3D models whose licence allows a film, with the credit to copy." },
  { view: "editor", name: "Editor", line: "The editor, drawn again: calmer, with one row for each thing you set by hand." },
];

/** What surrounds the films: what to make next, and when it goes out. Until the release it is the part called "Coming next". */
export function Tour() {
  const [now, setNow] = useState<Now>("trending");
  const { line } = VIEWS.find(({ view }) => view === now) ?? VIEWS[0];
  return (
    <section id="tour" className="gutter section">
      <div className="mx-auto max-w-7xl">
        <Heading title={RELEASED ? "Know what to make next" : "Coming next"} line={RELEASED ? undefined : "These parts are being finished for the next version. You cannot use them yet."} />
        <Tabs value={now} onValueChange={(value) => setNow(value as Now)} className="mt-8">
          {/* on a phone the row is swiped. Its own padding leaves room for the focus ring */}
          <div className="-mx-1 overflow-x-auto p-1 [scrollbar-width:none]">
            <TabsList aria-label="Parts of LaunchXd" className="max-w-none">
              {VIEWS.map(({ view, name }) => (
                <TabsTrigger key={view} value={view}>
                  {name}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>
          <TabsContent value={now}>
            <p className="mt-4 mb-8 min-h-12 max-w-[60ch] text-lede text-muted-foreground sm:min-h-0">{line}</p>
            {now === "editor" ? <VideoEditor className={WINDOW} /> : <AppWindow view={now} className={WINDOW} />}
            <Preview />
          </TabsContent>
        </Tabs>
        <Button variant="secondary" size="lg" className="mt-8 pointer-coarse:h-11" nativeButton={false} render={<Link href="/features" role="link" />}>
          See everything it can do <ArrowRight />
        </Button>
      </div>
    </section>
  );
}
