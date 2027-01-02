import { afterAll, beforeAll, expect, spyOn, test } from "bun:test";
import { createBilling } from "../src/server/billing/service";
import { createDodo } from "../src/server/billing/dodo";
import { setup, type Setup } from "./setup";

let s: Setup;
beforeAll(async () => void (s = await setup()));
afterAll(() => s.close());
let n = 0;
const someone = () => s.person(`b${++n}`);
const hear = (type: string, sub: string, event?: string) => {
  const { body, headers } = s.hook(type, s.fakes.subs.get(sub), event);
  return s.server.billing.webhook(body, headers);
};
const on = async (id: string) => (await s.server.billing.planOf(id)).on;
const paying = async () => {
  const user = await someone();
  const { sub } = s.fakes.subscribe({ product: "pdt_m", userId: user.id });
  await hear("subscription.active", sub);
  return { user, sub };
};

test("each status of Dodo gives Pro or not", async () => {
  const { user, sub } = await paying();
  for (const [status, want] of [["active", true], ["past_due", true], ["on_hold", false], ["paused", false], ["cancelled", false], ["expired", false], ["failed", false], ["pending", false], ["active", true]] as const) {
    s.fakes.change(sub, { status });
    await hear("subscription.updated", sub);
    expect([status, await on(user.id)]).toEqual([status, want]);
  }
  s.fakes.change(sub, { cancel_at_next_billing_date: true });
  await hear("subscription.updated", sub);
  const { on: still, subscription } = await s.server.billing.planOf(user.id);
  expect([still, subscription?.endsAtPeriodEnd, subscription?.plan]).toEqual([true, true, "monthly"]);
});
test("a forged webhook changes nothing", async () => {
  const user = await someone();
  const { sub } = s.fakes.subscribe({ product: "pdt_m", userId: user.id });
  const { body, headers } = s.hook("subscription.active", s.fakes.subs.get(sub));
  await expect(s.server.billing.webhook(body.replace("active", "actove"), headers)).rejects.toMatchObject({ status: 401 });
  expect(await on(user.id)).toBe(false);
});
test("what an old webhook says does not count, only how Dodo has it now", async () => {
  const { user, sub } = await paying();
  const old = s.hook("subscription.active", { ...s.fakes.subs.get(sub) });
  s.fakes.change(sub, { status: "cancelled" });
  await hear("subscription.cancelled", sub);
  await s.server.billing.webhook(old.body, old.headers);
  expect(await on(user.id)).toBe(false);
});
test("the same webhook twice is handled once", async () => {
  const { sub } = await paying();
  await hear("subscription.updated", sub, "msg_twice");
  const before = s.fakes.asked.length;
  await hear("subscription.updated", sub, "msg_twice");
  expect(s.fakes.asked.length).toBe(before);
});
test("what fails halfway is done when it comes again", async () => {
  const user = await someone();
  const { sub } = s.fakes.subscribe({ product: "pdt_y", userId: user.id });
  s.fakes.state.down = 2; // the retry fails as well
  await expect(hear("subscription.active", sub, "msg_half")).rejects.toThrow();
  expect(await on(user.id)).toBe(false);
  await hear("subscription.active", sub, "msg_half");
  expect(await on(user.id)).toBe(true);
});
test("a full refund of this period ends Pro, a partial or an older one does not", async () => {
  const { user, sub } = await paying();
  const tell = (r: object) => {
    const { body, headers } = s.hook("refund.succeeded", r);
    return s.server.billing.webhook(body, headers);
  };
  await tell(s.fakes.refund(sub, true));
  await tell(s.fakes.refund(sub, false, new Date(Date.now() - 864e5)));
  expect(await on(user.id)).toBe(true);
  await tell(s.fakes.refund(sub, false));
  expect(await on(user.id)).toBe(false);
});
test("other products of the shop, and people we do not know, are left alone", async () => {
  const user = await someone();
  const warn = spyOn(console, "warn").mockImplementation(() => {});
  await hear("subscription.active", s.fakes.subscribe({ product: "pdt_other", userId: user.id }).sub);
  await hear("subscription.active", s.fakes.subscribe({ product: "pdt_m", userId: "nobody" }).sub);
  // the address in Dodo is not proof of who somebody is
  await hear("subscription.active", s.fakes.subscribe({ product: "pdt_m", email: user.email }).sub);
  warn.mockRestore();
  expect(await on(user.id)).toBe(false);
});
test("one checkout is open at a time, also when two are asked for at once", async () => {
  const user = await someone();
  const made = () => s.fakes.asked.filter((a) => a.path === "/checkouts").length;
  const before = made();
  const [a, b] = await Promise.all([s.server.billing.checkout(user, "monthly"), s.server.billing.checkout(user, "monthly")]);
  expect(a).toBe(b);
  expect(made()).toBe(before + 1);
  const c = await s.server.billing.checkout(user, "yearly");
  expect(c).not.toBe(a);
  expect(s.fakes.carts.get(a.split("/").pop()!)!.expires).toBe(0);
});
test("nobody pays twice", async () => {
  const user = await someone();
  const url = await s.server.billing.checkout(user, "monthly");
  s.fakes.carts.get(url.split("/").pop()!)!.status = "succeeded"; // paid, and the webhook is still on its way
  await expect(s.server.billing.checkout(user, "yearly")).rejects.toMatchObject({ code: "confirming" });
  const { user: has, sub } = await paying();
  expect(await s.server.billing.checkout(has, "yearly")).toContain("/portal/");
  s.fakes.change(sub, { status: "on_hold" });
  await hear("subscription.on_hold", sub);
  expect(await s.server.billing.checkout(has, "monthly")).toContain("/portal/");
  s.fakes.change(sub, { status: "cancelled" });
  await hear("subscription.cancelled", sub);
  expect(await s.server.billing.checkout(has, "monthly")).toContain("/pay/");
});
test("a payment that failed can be tried again", async () => {
  const user = await someone();
  const url = await s.server.billing.checkout(user, "monthly");
  Object.assign(s.fakes.carts.get(url.split("/").pop()!)!, { status: "failed", payment: "pay_x" });
  expect(await s.server.billing.checkout(user, "monthly")).not.toBe(url);
});
test("a second subscription is told to the owner", async () => {
  const { user } = await paying();
  const warn = spyOn(console, "warn").mockImplementation(() => {});
  await hear("subscription.active", s.fakes.subscribe({ product: "pdt_y", userId: user.id }).sub);
  const said = warn.mock.calls.flat().join();
  warn.mockRestore();
  expect(said).toContain("pays for 2 subscriptions");
});
test("when the webhook of an ending is lost, Dodo is asked after the period", async () => {
  const { user, sub } = await paying();
  s.fakes.change(sub, { status: "expired" });
  let clock = Date.now();
  const later = createBilling({ db: s.server.db, dodo: createDodo(s.env.dodo), site: s.env.site, now: () => clock, log: () => {} });
  expect((await later.planOf(user.id)).on).toBe(true);
  clock += 40 * 864e5;
  s.fakes.state.down = 2;
  expect((await later.planOf(user.id)).on).toBe(true); // Dodo is down: nobody is shut out for that
  expect((await later.planOf(user.id)).on).toBe(false);
});
