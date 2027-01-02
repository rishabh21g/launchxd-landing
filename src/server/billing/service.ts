import { locked, type Db, type Tx } from "../db";
import type { PlanId } from "../env";
import { Refusal } from "../errors";
import { DodoError, type Dodo } from "./dodo";
import { checkouts, events, subscriptions, userExists, type Subscription } from "./repository";

const MINUTES = 60; // how long a checkout stays open
const STALE = 36e5; // how long after a missed renewal we go by what we have

/** past_due is Dodo's grace period after a failed renewal. cancelled means over: one that runs out later is still active. */
export const givesPro = (s: Pick<Subscription, "status" | "refunded">) => (s.status === "active" || s.status === "past_due") && !s.refunded;

/** What we go by: the one that gives Pro, or else the newest. */
export type Plan = { on: boolean; subscription: Subscription | null };
const planFrom = (all: Subscription[]): Plan => {
  const on = all.find(givesPro);
  return { on: Boolean(on), subscription: on ?? all[0] ?? null };
};

type Deps = { db: Db; dodo: Dodo; site: string; now?: () => number; log?: (line: string) => void };

export function createBilling({ db, dodo, site, now = Date.now, log = (line) => console.warn(line) }: Deps) {
  const account = `${site}/account`;

  /** Asks Dodo how a subscription is and keeps the answer. Whatever order things are heard in, what is kept is how it is now. */
  const sync = async (tx: Tx, id: string) => {
    const s = await dodo.subscription(id);
    const plan = dodo.planOf(s.product_id);
    const userId = s.metadata?.userId;
    if (!plan) return; // another product of the same shop
    if (typeof userId !== "string" || !(await userExists(tx, userId))) return log(`billing: subscription ${id} belongs to nobody here`);
    const since = Date.parse(s.previous_billing_date);
    const refunded = (await dodo.refunds(id)).some((r) => r.status === "succeeded" && !r.is_partial && Date.parse(r.created_at) >= since);
    await subscriptions.save(tx, {
      id,
      userId,
      customerId: s.customer.customer_id,
      plan,
      status: s.status,
      periodStart: new Date(s.previous_billing_date),
      periodEnd: new Date(s.next_billing_date),
      endsAtPeriodEnd: s.cancel_at_next_billing_date,
      refunded,
      createdAt: new Date(s.created_at),
    });
    const paid = (await subscriptions.of(tx, userId)).filter(givesPro);
    if (paid.length > 1) log(`billing: user ${userId} pays for ${paid.length} subscriptions (${paid.map((p) => p.id).join(", ")}). Cancel and refund one.`);
  };
  const lockOf = (id: string) => `subscription:${id}`;

  /** What someone has. Asks Dodo again when a renewal should have been heard of, so that a lost webhook shuts nobody out or in. */
  const planOf = async (userId: string): Promise<Plan> => {
    const all = await subscriptions.of(db, userId);
    const late = all.filter((s) => givesPro(s) && s.periodEnd && now() > s.periodEnd.getTime() && now() - s.syncedAt.getTime() > STALE);
    if (!late.length) return planFrom(all);
    for (const s of late) await locked(db, lockOf(s.id), (tx) => sync(tx, s.id)).catch((e) => log(`billing: ${s.id} was not checked again: ${(e as Error).message}`));
    return planFrom(await subscriptions.of(db, userId));
  };

  const portal = async (userId: string) => {
    const { subscription } = await planOf(userId);
    if (!subscription) throw new Refusal(404, "no_plan", "You have no plan yet.");
    return dodo.portal(subscription.customerId, account);
  };

  return {
    planOf,
    portal,

    /** The address where someone pays. Someone who has a plan is sent to it instead, so that nobody pays twice. */
    async checkout(user: { id: string; email: string; name: string }, plan: PlanId): Promise<string> {
      const { on, subscription } = await planOf(user.id);
      // a plan that is on hold comes back when its card is changed: a second one would be paid for beside it
      if (on || subscription?.status === "on_hold" || subscription?.status === "paused") return portal(user.id);
      return locked(db, `checkout:${user.id}`, async (tx) => {
        const open = await checkouts.of(tx, user.id);
        if (open && open.expiresAt.getTime() > now()) {
          const { payment_status: paid } = await dodo.checkout(open.sessionId);
          if (paid === "succeeded" || paid === "processing") throw new Refusal(409, "confirming", "Your payment is being confirmed. This takes a moment.");
          if (open.plan === plan && !paid) return open.url;
          await dodo.expireCheckout(open.sessionId).catch((e) => {
            // gone, or over already
            if (!(e instanceof DodoError) || (e.status !== 404 && e.status !== 409)) throw e;
          });
        }
        const made = await dodo.createCheckout({ userId: user.id, email: user.email, name: user.name, plan, returnUrl: `${account}?paid`, cancelUrl: account, minutes: MINUTES });
        await checkouts.save(tx, user.id, { sessionId: made.id, plan, url: made.url, expiresAt: new Date(now() + MINUTES * 6e4) });
        return made.url;
      });
    },

    /**
     * A webhook only says that something changed: we ask Dodo how it is now. It counts as handled once that is kept, both in one
     * transaction, so what fails halfway is done again when Dodo repeats it.
     */
    async webhook(body: string, headers: Headers): Promise<void> {
      if (!dodo.verify(body, headers, now())) throw new Refusal(401, "bad_signature", "The signature is not right.");
      const event = headers.get("webhook-id") as string;
      const { type = "", data } = JSON.parse(body) as { type?: string; data?: { subscription_id?: string; payment_id?: string } };
      if (await events.handled(db, event)) return;
      const id = type.startsWith("subscription.") ? data?.subscription_id : type === "refund.succeeded" && data?.payment_id ? await dodo.subscriptionOfPayment(data.payment_id) : null;
      if (!id) return events.done(db, event, type);
      await locked(db, lockOf(id), async (tx) => {
        await sync(tx, id);
        await events.done(tx, event, type);
      });
    },
  };
}

export type Billing = ReturnType<typeof createBilling>;
