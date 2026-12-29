import { Check } from "lucide-react";
import { Command } from "@/components/command";
import { GooeyTextReveal } from "@/components/ui/gooey-text-reveal";
import { BUYING, FREE, OWN_PLAN, PLANS, PRO } from "@/lib/pricing";
import { RELEASED } from "@/lib/release";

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

/** What is free, and what Pro adds. It comes with the version that has Pro. */
export function Pricing() {
  if (!RELEASED) return null;
  return (
    <section id="pricing" className="ground-ink gutter py-24 sm:py-36">
      <div className="mx-auto max-w-7xl">
        <GooeyTextReveal mode="scroll">
          <h2 className="font-heading font-medium text-title">Free to make, Pro to plan</h2>
        </GooeyTextReveal>
        <div className="mt-10 grid gap-4 sm:mt-14 lg:grid-cols-2">
          <div className="rounded-xl bg-fill p-6 sm:p-8">
            <h3 className="text-lg font-medium">Free</h3>
            <Price amount={FREE.price} />
            <Has things={FREE.has} />
          </div>
          <div className="rounded-xl bg-fill-strong p-6 sm:p-8">
            <h3 className="text-lg font-medium">Pro, {LEAD.name.toLowerCase()}</h3>
            <Price amount={LEAD.price} per={`${LEAD.per}, ${LEAD.note}`} />
            <Has things={PRO} />
            <dl className="mt-8 grid gap-3 border-t pt-6">
              {OTHERS.map(({ name, price, per, note }) => (
                <div key={name} className="flex flex-wrap justify-between gap-x-6">
                  <dt className="font-medium">{name}</dt>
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
            {BUYING} {OWN_PLAN}
          </p>
        </div>
      </div>
    </section>
  );
}
