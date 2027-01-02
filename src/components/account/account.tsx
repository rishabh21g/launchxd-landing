"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Command } from "@/components/command";
import { Note, Panel, Title, Wrong } from "@/components/account/shell";
import { Button } from "@/components/ui/button";
import { ask } from "@/lib/ask";
import { PLANS } from "@/lib/pricing";

export type View = {
  email: string;
  on: boolean;
  plan: { name: "monthly" | "yearly"; status: string; until: string | null; ends: boolean; refunded: boolean } | null;
  computers: { id: string; name: string; seen: string }[];
  limit: number;
};

const SOLD = PLANS.filter((p) => p.every);
const state = ({ on, plan }: View) => {
  if (!plan) return "You have no plan yet.";
  const name = plan.name === "yearly" ? "Yearly" : "Monthly";
  if (plan.status === "past_due") return `${name}. Your last payment failed. Change your card to keep Pro.`;
  if (plan.status === "on_hold") return `${name}, on hold: your payment failed. Change your card to get Pro back.`;
  if (plan.status === "paused") return `${name}, paused.`;
  if (plan.refunded) return "Your last payment was refunded, so your plan has ended.";
  if (!on) return "Your plan has ended. All you made is still on your computer.";
  return plan.ends ? `${name}. It ends on ${plan.until}, and is not renewed.` : `${name}. It renews on ${plan.until}.`;
};

export function Account({ view, paid }: { view: View; paid: "waiting" | "failed" | null }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(paid === "failed" ? "The payment did not go through. Nothing was charged." : "");
  const [tries, setTries] = useState(0);
  const waiting = paid === "waiting" && !view.on && tries < 20;

  // Dodo sends people back before, or just after, it tells us that they paid: only our server knows
  useEffect(() => {
    if (!waiting) return;
    const t = setTimeout(() => {
      setTries((n) => n + 1);
      router.refresh();
    }, 2000);
    return () => clearTimeout(t);
  }, [waiting, tries, router]);

  const open = async (path: string, body?: unknown) => {
    setBusy(true);
    const r = await ask("POST", path, body ?? {});
    if (r.ok && typeof r.body.url === "string") return window.location.assign(r.body.url);
    setBusy(false);
    if (!r.ok) setError(r.error);
  };
  const remove = async (id: string) => {
    setBusy(true);
    const r = await ask("DELETE", `/api/computers/${id}`);
    setBusy(false);
    setError(r.ok ? "" : r.error);
    router.refresh();
  };
  const signOut = async () => {
    await ask("POST", "/api/auth/sign-out", {});
    router.push("/");
  };

  // one that is on hold or paused comes back in the portal, and is not bought again
  const held = view.plan?.status === "on_hold" || view.plan?.status === "paused";
  return (
    <>
      <Title>{view.on ? "You have Pro" : "Your account"}</Title>
      <Note>{view.email}</Note>
      <Wrong>{error}</Wrong>

      <Panel>
        <h2 className="font-medium">Plan</h2>
        {waiting ? (
          <p role="status" className="mt-1 text-sm text-muted-foreground">
            Your payment is being confirmed. This takes a moment.
          </p>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">{paid === "waiting" && !view.on ? "Your payment is not confirmed yet. Look here again in a few minutes before you pay again." : state(view)}</p>
        )}
        <div className="mt-4 flex flex-wrap gap-2">
          {!view.on && !held && !waiting && SOLD.map((p, i) => (
            <Button key={p.name} variant={i ? "secondary" : "default"} disabled={busy} onClick={() => void open("/api/checkout", { plan: p.name.toLowerCase() })}>
              ${p.price} {p.per}
            </Button>
          ))}
          {view.plan && (
            <Button variant={held ? "default" : "secondary"} disabled={busy} onClick={() => void open("/api/portal")}>
              {held ? "Change card" : "Card, invoices and cancelling"}
            </Button>
          )}
        </div>
      </Panel>

      {view.on && (
        <Panel>
          <h2 className="font-medium">Get LaunchXd Pro</h2>
          <p className="mt-1 mb-4 text-sm text-muted-foreground">Run this in the Terminal of your Mac. The same command updates it.</p>
          <Command command="npx launchxd@latest pro" />
        </Panel>
      )}

      {(view.on || view.computers.length > 0) && (
        <Panel>
          <h2 className="font-medium">
            Computers, {view.computers.length} of {view.limit}
          </h2>
          {view.computers.length === 0 && <p className="mt-1 text-sm text-muted-foreground">None yet.</p>}
          <ul>
            {view.computers.map((c) => (
              <li key={c.id} className="mt-3 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="truncate text-sm">{c.name}</p>
                  <p className="text-xs text-muted-foreground">Last used {c.seen}</p>
                </div>
                <Button variant="ghost" size="sm" disabled={busy} aria-label={`Remove ${c.name}`} onClick={() => void remove(c.id)}>
                  Remove
                </Button>
              </li>
            ))}
          </ul>
        </Panel>
      )}

      <div className="mt-6 flex justify-center">
        <Button variant="ghost" onClick={() => void signOut()}>
          Sign out
        </Button>
      </div>
    </>
  );
}
