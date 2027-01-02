import { createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import type { Env, PlanId } from "../env";

/** Dodo Payments, over its REST API: https://docs.dodopayments.com/api-reference. Nothing else in here knows how Dodo talks. */

export type DodoSubscription = {
  subscription_id: string;
  product_id: string;
  status: "pending" | "active" | "on_hold" | "paused" | "cancelled" | "failed" | "expired" | "past_due";
  customer: { customer_id: string; email: string };
  metadata: Record<string, unknown>;
  created_at: string;
  previous_billing_date: string;
  next_billing_date: string;
  cancel_at_next_billing_date: boolean;
};
export type DodoRefund = { refund_id: string; status: "succeeded" | "failed" | "pending" | "review"; is_partial: boolean; created_at: string };
export type DodoCheckout = { id: string; payment_status?: string | null; expires_at: string };

/** Dodo gave no usable answer. `status` is 0 when it was not reached. */
export class DodoError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

const WAIT = 8_000; // with the one retry, well within the 30 seconds that a webhook may take
const CLOCK = 5 * 60; // how far a webhook's time may be off, in seconds

export function createDodo({ api, key, webhookSecret, products }: Env["dodo"]) {
  const call = async <T>(method: "GET" | "POST", path: string, body?: unknown): Promise<T> => {
    // the same for the retry, so that Dodo does the work once however often it is asked
    const headers: Record<string, string> = { authorization: `Bearer ${key}`, ...(method === "POST" && { "idempotency-key": randomUUID() }), ...(body !== undefined && { "content-type": "application/json" }) };
    const once = async () => {
      let r: Response;
      try {
        r = await fetch(`${api}${path}`, { method, headers, body: body === undefined ? undefined : JSON.stringify(body), signal: AbortSignal.timeout(WAIT), cache: "no-store" });
      } catch (e) {
        throw new DodoError(0, `Dodo was not reached: ${(e as Error).message}`);
      }
      if (r.ok) return (await r.json()) as T;
      const said = (await r.json().catch(() => ({}))) as { code?: string; message?: string };
      throw new DodoError(r.status, `Dodo answered ${r.status} to ${method} ${path.split("?")[0]}: ${said.code ?? ""} ${said.message ?? ""}`.trim());
    };
    try {
      return await once();
    } catch (e) {
      if (!(e instanceof DodoError) || (e.status !== 0 && e.status < 500)) throw e;
      return once();
    }
  };
  const id = encodeURIComponent;

  return {
    planOf: (product: string): PlanId | null => (product === products.monthly ? "monthly" : product === products.yearly ? "yearly" : null),

    async createCheckout(o: { userId: string; email: string; name: string; plan: PlanId; returnUrl: string; cancelUrl: string; minutes: number }) {
      const r = await call<{ session_id: string; checkout_url?: string | null }>("POST", "/checkouts", {
        product_cart: [{ product_id: products[o.plan], quantity: 1 }],
        customer: { email: o.email, name: o.name || null },
        // comes back with the subscription, and is how we know whose it is
        metadata: { userId: o.userId },
        return_url: o.returnUrl,
        cancel_url: o.cancelUrl,
        session_expires_in_minutes: o.minutes,
        feature_flags: { allow_customer_editing_email: false },
      });
      if (!r.checkout_url) throw new DodoError(502, "Dodo gave no address for the checkout.");
      return { id: r.session_id, url: r.checkout_url };
    },
    checkout: (session: string) => call<DodoCheckout>("GET", `/checkouts/${id(session)}`),
    expireCheckout: (session: string) => call<DodoCheckout>("POST", `/checkouts/${id(session)}/expire`),

    subscription: (subscription: string) => call<DodoSubscription>("GET", `/subscriptions/${id(subscription)}`),
    async refunds(subscription: string) {
      return (await call<{ items: DodoRefund[] }>("GET", `/refunds?${new URLSearchParams({ subscription_id: subscription, status: "succeeded", page_size: "100" })}`)).items;
    },
    /** Which subscription a payment was for, if any. */
    async subscriptionOfPayment(payment: string) {
      return (await call<{ subscription_id?: string | null }>("GET", `/payments/${id(payment)}`)).subscription_id ?? null;
    },

    /** The page where someone changes their card or cancels. The link works for 24 hours. */
    async portal(customer: string, returnUrl: string) {
      return (await call<{ link: string }>("POST", `/customers/${id(customer)}/customer-portal/session?${new URLSearchParams({ return_url: returnUrl })}`)).link;
    },

    /** Whether Dodo sent this webhook, and just now. `body` is exactly what arrived. Standard Webhooks: standardwebhooks.com. */
    verify(body: string, headers: Headers, now = Date.now()): boolean {
      const [msg, at, signatures] = ["webhook-id", "webhook-timestamp", "webhook-signature"].map((h) => headers.get(h));
      if (!msg || !at || !signatures || !/^\d+$/.test(at) || Math.abs(now / 1000 - Number(at)) > CLOCK) return false;
      const secret = Buffer.from(webhookSecret.replace(/^whsec_/, ""), "base64");
      const ours = createHmac("sha256", secret).update(`${msg}.${at}.${body}`).digest();
      // more than one while a secret is being changed
      return signatures.split(" ").some((s) => {
        const [version, value] = s.split(",");
        const theirs = Buffer.from(value ?? "", "base64");
        return version === "v1" && theirs.length === ours.length && timingSafeEqual(theirs, ours);
      });
    },
  };
}

export type Dodo = ReturnType<typeof createDodo>;
