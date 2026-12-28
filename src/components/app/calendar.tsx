import { Bell, ChevronLeft, ChevronRight, CircleCheck, Clapperboard, Copy, ExternalLink, Lightbulb, Plus, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, Choices, Press } from "./parts";
import { Page } from "./page";

type Plan = { day: number; time: string; title: string; places: string; state: "Idea" | "Making" | "Ready" | "Time to post" };
const STATES: Record<Plan["state"], LucideIcon> = { Idea: Lightbulb, Making: Clapperboard, Ready: CircleCheck, "Time to post": Bell };

/* A month that starts on a Monday, with made-up plans. */
const PLANS: Plan[] = [
  { day: 3, time: "09:00", title: "The tab you never closed", places: "YouTube", state: "Ready" },
  { day: 5, time: "12:30", title: "One week, one window", places: "LinkedIn, X", state: "Ready" },
  { day: 11, time: "17:00", title: "What 40 tabs sound like", places: "Instagram", state: "Time to post" },
  { day: 11, time: "17:00", title: "The same, upright", places: "TikTok", state: "Making" },
  { day: 16, time: "10:00", title: "Launch film", places: "YouTube, X", state: "Making" },
  { day: 20, time: "09:00", title: "Closed for the evening", places: "X", state: "Idea" },
];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const TODAY = 11;
const WAITING = ["Before and after, in one shot", "A film about the smallest button", "What we left out"];

const Entry = ({ plan: { time, title, places, state } }: { plan: Plan }) => {
  const Icon = STATES[state];
  return (
    <div className="rounded-lg bg-fill px-2 py-1.5">
      <p className="truncate text-xs leading-4 font-medium">{title}</p>
      <p className="flex items-center gap-1.5 text-[11px] leading-4 text-muted-foreground">
        <span className="font-mono text-[10px]">{time}</span>
        <span className="truncate max-@5xl:hidden">{places}</span>
        <Icon className={cn("ml-auto size-3 shrink-0", state === "Time to post" && "text-foreground")} />
      </p>
    </div>
  );
};

/** What the app says when it is time. The person posts it. */
const Reminder = () => (
  <Card className="absolute right-4 bottom-4 left-4 bg-popover p-4 shadow-[0_16px_32px_-8px_rgb(0_0_0/0.65)] @md:left-auto @md:w-88">
    <p className="text-sm font-medium">Time to post “What 40 tabs sound like”</p>
    <p className="mt-3 flex items-center text-xs">
      <span className="mr-auto">Instagram</span>
      <Press className="px-2.5">
        <Copy /> Copy text
      </Press>
      <Press face="fill">
        <ExternalLink /> Open the site
      </Press>
    </p>
  </Card>
);

export function CalendarView() {
  return (
    <Page
      icon="calendar"
      title="Calendar"
      tabs={
        <span className="flex items-center gap-3">
          <span className="flex items-center max-@3xl:hidden">
            <Press icon>
              <ChevronLeft />
            </Press>
            <Press face="fill">Today</Press>
            <Press icon>
              <ChevronRight />
            </Press>
          </span>
          <Choices all={["Month", "Week"]} now="Month" />
        </span>
      }
      actions={
        <Press face="white">
          <Plus /> New plan
        </Press>
      }
    >
      <div className="absolute inset-x-0 top-16 bottom-0 flex">
        {/* a narrow window lists the plans; a wide one shows the month */}
        <div className="grid flex-1 content-start gap-1 p-4 @2xl:hidden">
          {PLANS.map((plan) => (
            <div key={plan.title} className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-center">
              <span className={cn("text-xs font-medium tabular-nums", plan.day !== TODAY && "text-muted-foreground")}>{plan.day}</span>
              <Entry plan={plan} />
            </div>
          ))}
        </div>
        <div className="flex min-w-0 flex-1 flex-col max-@2xl:hidden">
          <div className="grid grid-cols-7 border-b text-xs text-muted-foreground">
            {DAYS.map((day) => (
              <span key={day} className="p-2">
                {day}
              </span>
            ))}
          </div>
          <div className="grid min-h-0 flex-1 auto-rows-fr grid-cols-7">
            {Array.from({ length: 35 }, (_, i) => (
              <div key={i} className={cn("min-w-0 border-b px-1", i % 7 > 0 && "border-l", i > 30 && "bg-stage/60")}>
                <p className="flex h-8 items-center px-0.5 text-xs font-medium tabular-nums">
                  <span className={cn("grid h-6 min-w-6 place-items-center rounded-full", i + 1 === TODAY && "bg-paper text-ink", i > 30 && "text-muted-foreground")}>{(i % 31) + 1}</span>
                </p>
                <div className="grid gap-1">
                  {PLANS.filter(({ day }) => day === i + 1).map((plan) => (
                    <Entry key={plan.title} plan={plan} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="w-56 shrink-0 border-l max-@5xl:hidden">
          <p className="flex justify-between border-b px-3 py-2 text-xs font-medium">
            No date yet <span className="text-muted-foreground">{WAITING.length}</span>
          </p>
          <div className="grid gap-1.5 p-2">
            {WAITING.map((title) => (
              <p key={title} className="rounded-lg bg-fill px-2.5 py-2 text-xs leading-4 font-medium">
                {title}
              </p>
            ))}
          </div>
        </div>
        <Reminder />
      </div>
    </Page>
  );
}
