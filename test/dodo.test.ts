import { afterAll, beforeAll, expect, test } from "bun:test";
import { KEY, SECRET } from "./setup";
import { startFakes } from "../scripts/fakes";
import { createDodo, DodoError } from "../src/server/billing/dodo";

const port = 19_310;
let fakes: ReturnType<typeof startFakes>;
const config = { api: `http://127.0.0.1:${port}/dodo`, key: KEY, webhookSecret: SECRET, products: { monthly: "pdt_m", yearly: "pdt_y" } };
const dodo = createDodo(config);
beforeAll(() => void (fakes = startFakes({ port, site: "http://127.0.0.1:9", key: KEY, secret: SECRET })));
afterAll(() => fakes.stop());
const last = () => fakes.asked.at(-1)!;

test("a checkout is asked for as the docs say", async () => {
  const made = await dodo.createCheckout({ userId: "u1", email: "a@b.c", name: "A", plan: "yearly", returnUrl: "https://s/account?paid", cancelUrl: "https://s/account", minutes: 60 });
  expect(made.url).toStartWith("http");
  expect(last()).toMatchObject({ method: "POST", path: "/checkouts" });
  expect(last().headers).toMatchObject({ authorization: `Bearer ${KEY}`, "content-type": "application/json" });
  expect(last().headers["idempotency-key"]).toMatch(/^[0-9a-f-]{36}$/);
  expect(last().body).toEqual({ product_cart: [{ product_id: "pdt_y", quantity: 1 }], customer: { email: "a@b.c", name: "A" }, metadata: { userId: "u1" }, return_url: "https://s/account?paid", cancel_url: "https://s/account", session_expires_in_minutes: 60, feature_flags: { allow_customer_editing_email: false } });
  await dodo.expireCheckout(made.id);
  expect(last()).toMatchObject({ method: "POST", path: `/checkouts/${made.id}/expire` });
});
test("the other addresses are as the docs say", async () => {
  const { sub, payment } = fakes.subscribe({ product: "pdt_m", userId: "u1" });
  expect((await dodo.subscription(sub)).status).toBe("active");
  expect(last()).toMatchObject({ method: "GET", path: `/subscriptions/${sub}` });
  await dodo.refunds(sub);
  expect(last().path).toBe(`/refunds?subscription_id=${sub}&status=succeeded&page_size=100`);
  expect(await dodo.subscriptionOfPayment(payment)).toBe(sub);
  await dodo.portal("cus_1", "https://s/account");
  expect(last()).toMatchObject({ method: "POST", path: "/customers/cus_1/customer-portal/session?return_url=https%3A%2F%2Fs%2Faccount" });
});
test("a fault of Dodo is tried once more with the same key, and a refusal is not", async () => {
  fakes.state.down = 1;
  await dodo.portal("cus_1", "https://s/");
  const [a, b] = fakes.asked.slice(-2);
  expect(a.headers["idempotency-key"]).toBe(b.headers["idempotency-key"]);
  const before = fakes.asked.length;
  await expect(dodo.subscription("sub_none")).rejects.toBeInstanceOf(DodoError);
  expect(fakes.asked.length).toBe(before + 1);
});
test("only a webhook that Dodo signed just now counts", () => {
  const body = '{"type":"subscription.active"}';
  const now = Date.now();
  const at = Math.floor(now / 1000);
  const of = (h: Record<string, string>) => new Headers(h);
  const good = fakes.signed(body, "msg_1", at);
  expect(dodo.verify(body, of(good), now)).toBe(true);
  expect(dodo.verify(`${body} `, of(good), now)).toBe(false);
  expect(dodo.verify(body, of({ ...good, "webhook-id": "msg_2" }), now)).toBe(false);
  expect(dodo.verify(body, of(fakes.signed(body, "msg_1", at - 301)), now)).toBe(false);
  expect(dodo.verify(body, of(fakes.signed(body, "msg_1", at + 302)), now)).toBe(false);
  expect(dodo.verify(body, of({ ...good, "webhook-signature": "v1," }), now)).toBe(false);
  expect(dodo.verify(body, of({ ...good, "webhook-signature": good["webhook-signature"].replace("v1", "v2") }), now)).toBe(false);
  expect(dodo.verify(body, new Headers(), now)).toBe(false);
  // while the secret is being changed there are two
  expect(dodo.verify(body, of({ ...good, "webhook-signature": `v1,AAAA ${good["webhook-signature"]}` }), now)).toBe(true);
  expect(createDodo({ ...config, webhookSecret: "whsec_b3RoZXI=" }).verify(body, of(good), now)).toBe(false);
});
