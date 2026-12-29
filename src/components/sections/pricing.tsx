"use client";

import { Check } from "lucide-react";
import { useRef } from "react";
import { Badge } from "@/components/app/parts";
import { Viewfinder } from "@/components/brand";
import { Command } from "@/components/command";
import { GooeyTextReveal } from "@/components/ui/gooey-text-reveal";
import { gsap, MOTION, useGSAP } from "@/lib/gsap";
import { BUYING, FREE, FREE_TODAY, OWN_PLAN, PLANS, PRO, STAYS_FREE } from "@/lib/pricing";
import { RELEASED } from "@/lib/release";
import { SITE } from "@/lib/site";

const [LEAD, ...OTHERS] = PLANS;

function Price({ amount, per }: { amount: number; per?: string }) {
  return (
    <p className="mt-3 flex flex-wrap items-baseline gap-x-3">
      <span className="font-heading font-medium text-title">${amount}</span>
      {per && <span className="text-muted-foreground">{per}</span>}
    </p>
  );
}

function Has({ things }: { things: readonly string[] }) {
  return (
    <ul className="mt-6 grid gap-3">
      {things.map((thing) => (
        <li key={thing} className="flex items-start gap-3">
          <Check aria-hidden className="mt-1 size-4 shrink-0 text-muted-foreground" />
          {thing}
        </li>
      ))}
    </ul>
  );
}

/** What is free, and what Pro adds. Until Pro is out it is shown as coming: the mark's brackets close on it, and there is nothing to buy. */
export function Pricing() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (RELEASED) return;
      gsap.matchMedia().add(MOTION, () => {
        gsap
          .timeline({ defaults: { ease: "power3.out" }, scrollTrigger: { trigger: "[data-pro]", start: "top 75%", once: true } })
          .from("[data-pro]", { y: 48, opacity: 0, duration: 0.8 })
          .from("[data-finder]", { scale: 1.14, opacity: 0, duration: 0.7, ease: "power4.out" }, 0.45)
          .from("[data-pro] li", { x: -12, opacity: 0, duration: 0.4, stagger: 0.07 }, 0.5);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="pricing" className="ground-ink gutter py-24 sm:py-36">
      <div className="mx-auto max-w-7xl">
        <GooeyTextReveal mode="scroll">
          <h2 className="font-heading font-medium text-title">{RELEASED ? "Free to make, Pro to plan" : "LaunchXd Pro is coming"}</h2>
        </GooeyTextReveal>
        {!RELEASED && <p className="mt-4 max-w-[52ch] text-lede text-muted-foreground">Know what to make next, and when to post it. {STAYS_FREE}</p>}
        <div className="mt-10 grid gap-4 sm:mt-14 lg:grid-cols-2">
          <div className="rounded-xl bg-fill p-6 sm:p-8">
            <h3 className="text-lg font-medium">{RELEASED ? "Free" : "LaunchXd today"}</h3>
            <Price amount={FREE.price} per={RELEASED ? undefined : "free and open source"} />
            <Has things={RELEASED ? FREE.has : FREE_TODAY} />
          </div>
          <div data-pro className="relative rounded-xl bg-fill-strong p-6 sm:p-8">
            {!RELEASED && (
              <span data-finder aria-hidden className="pointer-events-none absolute -inset-2">
                <Viewfinder />
              </span>
            )}
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <h3 className="text-lg font-medium">Pro, {LEAD.name.toLowerCase()}</h3>
              {!RELEASED && <Badge className="h-7 px-2.5 text-sm">Coming in the next version</Badge>}
            </div>
            <Price amount={LEAD.price} per={RELEASED ? `${LEAD.per}, ${LEAD.note}` : `${LEAD.per} (${LEAD.note}), planned price`} />
            <Has things={PRO} />
            <dl className="mt-8 grid gap-3 border-t pt-6">
              {OTHERS.map(({ name, price, per, note }) => (
                <div key={name} className="flex flex-wrap justify-between gap-x-6">
                  <dt className="font-medium">
                    {name}
                    {!RELEASED && ", planned"}
                  </dt>
                  <dd className="text-muted-foreground">
                    ${price} {per}
                    {note && `, ${note}`}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:gap-14">
          <Command className="shrink-0" />
          <p className="max-w-[60ch] text-muted-foreground">
            {RELEASED ? (
              BUYING
            ) : (
              <>
                Start free today. You cannot buy Pro yet. To hear when it is out,{" "}
                <a href={SITE.repo} className="focus-ring rounded-xs text-foreground underline decoration-border-strong underline-offset-4 hover:decoration-current">
                  watch LaunchXd on GitHub
                </a>
                .
              </>
            )}{" "}
            {OWN_PLAN}
          </p>
        </div>
      </div>
    </section>
  );
}
