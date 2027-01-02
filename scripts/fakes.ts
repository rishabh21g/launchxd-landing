// bun run fakes: stands in for Dodo Payments, Resend and GitHub on this computer, each as its docs say it answers. Our code is
// the same either way: only the address differs. Production refuses to start with it (src/server/env.ts).
import { createHmac, randomBytes } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import type { DodoRefund, DodoSubscription } from "../src/server/billing/dodo";

type Options = { port: number; site: string; key: string; secret: string; /** holds app.json and the zips */ releases?: string; say?: (line: string) => void };
type Cart = { id: string; url: string; body: Record<string, never> & { product_cart: { product_id: string }[]; customer: { email: string }; metadata: Record<string, string>; return_url: string }; expires: number; payment: string | null; status: string | null };
type Asked = { method: string; path: string; headers: Record<string, string>; body: unknown };

const json = (status: number, body: unknown) => Response.json(body, { status });
const page = (title: string, body: string) => new Response(`<!doctype html><meta name="viewport" content="width=device-width"><title>${title}</title><body style="font:16px system-ui;max-width:30rem;margin:4rem auto;padding:0 1rem"><h1>${title}</h1><p>A stand-in on this computer. No money moves.</p>${body}`, { headers: { "content-type": "text/html" } });
const button = (to: string, label: string) => `<form method="post" action="${to}" style="margin:.5rem 0"><button style="font:inherit;padding:.5rem 1rem">${label}</button></form>`;

export function startFakes({ port, site, key, secret, releases, say = () => {} }: Options) {
  const carts = new Map<string, Cart>();
  const subs = new Map<string, DodoSubscription>();
  const refunds = new Map<string, (DodoRefund & { subscription_id: string })[]>();
  const payments = new Map<string, string>();
  const mails: { to: string; link: string }[] = [];
  const asked: Asked[] = [];
  const state = { down: 0 };
  const id = (kind: string) => `${kind}_${randomBytes(8).toString("hex")}`;

  const signed = (body: string, event = id("msg"), at = Math.floor(Date.now() / 1000)) => ({
    "content-type": "application/json",
    "webhook-id": event,
    "webhook-timestamp": String(at),
    "webhook-signature": `v1,${createHmac("sha256", Buffer.from(secret.replace(/^whsec_/, ""), "base64")).update(`${event}.${at}.${body}`).digest("base64")}`,
  });
  /** Sends a webhook, as Dodo does. */
  const tell = async (type: string, data: unknown) => {
    const body = JSON.stringify({ business_id: "bus_fake", type, timestamp: new Date().toISOString(), data });
    const r = await fetch(`${site}/api/webhooks/dodo`, { method: "POST", headers: signed(body), body }).catch((e) => ({ status: (e as Error).message }));
    say(`webhook ${type}: ${r.status}`);
  };
  const change = (sub: string, to: Partial<DodoSubscription>) => {
    const s = subs.get(sub);
    if (!s) throw new Error(`There is no subscription ${sub}`);
    Object.assign(s, to);
    return s;
  };
  const subscribe = (o: { product: string; userId?: string; email?: string; status?: DodoSubscription["status"] }) => {
    const [now, next] = [new Date(), new Date()];
    next.setMonth(next.getMonth() + 1);
    const s: DodoSubscription = { subscription_id: id("sub"), product_id: o.product, status: o.status ?? "active", customer: { customer_id: id("cus"), email: o.email ?? "a@example.com" }, metadata: o.userId ? { userId: o.userId } : {}, created_at: now.toISOString(), previous_billing_date: now.toISOString(), next_billing_date: next.toISOString(), cancel_at_next_billing_date: false };
    subs.set(s.subscription_id, s);
    const payment = id("pay");
    payments.set(payment, s.subscription_id);
    return { sub: s.subscription_id, payment };
  };
  const refund = (sub: string, partial: boolean, at = new Date()) => {
    const r = { refund_id: id("ref"), status: "succeeded" as const, is_partial: partial, created_at: at.toISOString(), subscription_id: sub };
    refunds.set(sub, [...(refunds.get(sub) ?? []), r]);
    return { ...r, payment_id: [...payments].find(([, s]) => s === sub)?.[0] };
  };

  const dodo = async (req: Request, p: string, q: URLSearchParams): Promise<Response> => {
    const bit = p.split("/").slice(1).map(decodeURIComponent);
    // what a person sees
    if (bit[0] === "pay") {
      const cart = carts.get(bit[1]);
      if (!cart) return page("Checkout", "Not found.");
      if (req.method === "GET") return page("Checkout", `<p>${cart.body.product_cart[0].product_id}, for ${cart.body.customer.email}</p>${button(`/dodo/pay/${cart.id}/yes`, "Pay")}${button(`/dodo/pay/${cart.id}/no`, "Let it fail")}`);
      const good = bit[2] === "yes";
      const made = subscribe({ product: cart.body.product_cart[0].product_id, userId: cart.body.metadata.userId, email: cart.body.customer.email, status: good ? "active" : "failed" });
      Object.assign(cart, { payment: made.payment, status: good ? "succeeded" : "failed" });
      await tell(good ? "subscription.active" : "subscription.failed", subs.get(made.sub));
      return Response.redirect(`${cart.body.return_url}${cart.body.return_url.includes("?") ? "&" : "?"}status=${good ? "active" : "failed"}`, 303);
    }
    if (bit[0] === "portal") {
      const all = [...subs.values()].filter((s) => s.customer.customer_id === bit[1]);
      if (req.method === "GET") return page("Customer portal", all.map((s) => `<h2>${s.product_id}: ${s.status}${s.cancel_at_next_billing_date ? ", ends at the period's end" : ""}</h2>${[["cancel", "Cancel at the next billing date"], ["keep", "Do not cancel"], ["late", "A renewal fails: grace period"], ["hold", "The grace period runs out: on hold"], ["active", "Paid again"], ["end", "It ends now"], ["refund", "Refund it in full"]].map(([to, label]) => button(`/dodo/portal/${bit[1]}/${s.subscription_id}/${to}`, label)).join("")}`).join("") + `<p><a href="${site}/account">Back to LaunchXd</a></p>`);
      const to = bit[3];
      if (to === "refund") await tell("refund.succeeded", refund(bit[2], false));
      else {
        const s = change(bit[2], to === "cancel" ? { cancel_at_next_billing_date: true } : to === "keep" ? { cancel_at_next_billing_date: false } : { status: ({ late: "past_due", hold: "on_hold", active: "active", end: "cancelled" } as const)[to as "late"] });
        await tell({ late: "subscription.past_due", hold: "subscription.on_hold", active: "subscription.renewed", end: "subscription.cancelled" }[to] ?? "subscription.updated", s);
      }
      return Response.redirect(`http://127.0.0.1:${port}/dodo/portal/${bit[1]}`, 303);
    }
    // the API
    const text = await req.text();
    const body = text ? JSON.parse(text) : undefined;
    asked.push({ method: req.method, path: p + (q.size ? `?${q}` : ""), headers: Object.fromEntries(req.headers), body });
    if (state.down > 0) return (state.down--, json(503, { code: "INTERNAL_SERVER_ERROR", message: "down" }));
    if (req.headers.get("authorization") !== `Bearer ${key}`) return json(401, { code: "UNAUTHORIZED", message: "Unauthorized" });
    const none = () => json(404, { code: "NOT_FOUND", message: "Not found" });
    const cart = carts.get(bit[1]);
    const status = (c: Cart) => ({ id: c.id, created_at: new Date().toISOString(), expires_at: new Date(c.expires).toISOString(), payment_id: c.payment, payment_status: c.status });
    if (req.method === "POST" && p === "/checkouts") {
      if (!body?.product_cart?.length) return json(422, { code: "INVALID_REQUEST_BODY", message: "product_cart is required" });
      const c: Cart = { id: id("cks"), url: "", body, expires: Date.now() + (body.session_expires_in_minutes ?? 1440) * 6e4, payment: null, status: null };
      c.url = `http://127.0.0.1:${port}/dodo/pay/${c.id}`;
      carts.set(c.id, c);
      return json(200, { session_id: c.id, checkout_url: c.url });
    }
    if (bit[0] === "checkouts" && req.method === "GET") return cart ? json(200, status(cart)) : none();
    if (bit[0] === "checkouts" && bit[2] === "expire") {
      if (!cart) return none();
      if (cart.payment || cart.expires < Date.now()) return json(409, { code: "CONFLICT", message: "The checkout session has expired or already has a payment" });
      cart.expires = 0;
      return json(200, status(cart));
    }
    if (bit[0] === "subscriptions") return subs.has(bit[1]) ? json(200, subs.get(bit[1])) : none();
    if (bit[0] === "refunds") return json(200, { items: refunds.get(q.get("subscription_id") ?? "") ?? [] });
    if (bit[0] === "payments") return payments.has(bit[1]) ? json(200, { payment_id: bit[1], subscription_id: payments.get(bit[1]) }) : none();
    if (bit[0] === "customers" && bit[2] === "customer-portal") return json(200, { link: `http://127.0.0.1:${port}/dodo/portal/${bit[1]}` });
    return none();
  };

  const github = (req: Request, p: string): Response => {
    const files = releases && fs.existsSync(releases) ? fs.readdirSync(releases).filter((f) => f === "app.json" || f.endsWith(".zip")) : [];
    if (p.startsWith("/file/")) return new Response(Bun.file(path.join(releases as string, files[Number(p.slice(6)) - 1])));
    if (!req.headers.get("authorization")) return json(401, { message: "Requires authentication" });
    if (p.endsWith("/releases/latest")) return files.length ? json(200, { assets: files.map((name, i) => ({ id: i + 1, name })) }) : json(404, { message: "Not Found" });
    const asset = p.match(/\/releases\/assets\/(\d+)$/)?.[1];
    return asset ? Response.redirect(`http://127.0.0.1:${port}/github/file/${asset}`, 302) : json(404, { message: "Not Found" });
  };

  const http = Bun.serve({
    port,
    hostname: "127.0.0.1",
    async fetch(req) {
      const { pathname, searchParams } = new URL(req.url);
      const at = (base: string) => pathname.startsWith(`${base}/`) && pathname.slice(base.length);
      const d = at("/dodo");
      if (d) return dodo(req, d, searchParams);
      const g = at("/github");
      if (g) return github(req, g);
      if (pathname === "/resend/emails") {
        const { to, text } = (await req.json()) as { to: string[]; text: string };
        const mail = { to: to[0], link: text.match(/https?:\S+/)?.[0] ?? "" };
        mails.push(mail);
        say(`email to ${mail.to}: ${mail.link}`);
        return json(200, { id: id("email") });
      }
      return json(404, {});
    },
  });
  return { asked, carts, subs, mails, state, signed, tell, subscribe, change, refund, stop: () => http.stop(true) };
}

if (import.meta.main) {
  const need = (k: string) => process.env[k] ?? (console.error(`${k} is not set. See .env.example.`), process.exit(1));
  const port = Number(new URL(process.env.FAKES_URL ?? "http://127.0.0.1:4910").port);
  startFakes({ port, site: need("NEXT_PUBLIC_SITE_URL"), key: need("DODO_API_KEY"), secret: need("DODO_WEBHOOK_SECRET"), releases: process.env.FAKE_RELEASES, say: console.log });
  console.log(`Dodo Payments, Resend and GitHub stand in at http://127.0.0.1:${port}. Sign-in links are shown here.`);
}
