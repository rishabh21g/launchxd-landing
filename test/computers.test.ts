import { afterAll, beforeAll, expect, test } from "bun:test";
import { createPublicKey, verify } from "node:crypto";
import { setup, type Setup } from "./setup";

let s: Setup;
beforeAll(async () => void (s = await setup()));
afterAll(() => s.close());
const mac = (n: number) => ({ id: String(n).repeat(64), name: `Mac ${n}` });
const paying = async (id: string) => {
  const user = await s.person(id);
  const { sub } = s.fakes.subscribe({ product: "pdt_y", userId: id });
  const { body, headers } = s.hook("subscription.active", s.fakes.subs.get(sub));
  await s.server.billing.webhook(body, headers);
  return { user, sub };
};

test("no plan, no pass", async () => {
  await s.person("c0");
  await expect(s.server.computers.pass("c0", mac(1), true)).rejects.toMatchObject({ status: 402, code: "no_plan" });
  const { sub } = await paying("c00");
  s.fakes.change(sub, { status: "on_hold" });
  const { body, headers } = s.hook("subscription.on_hold", s.fakes.subs.get(sub));
  await s.server.billing.webhook(body, headers);
  await expect(s.server.computers.pass("c00", mac(1), true)).rejects.toMatchObject({ status: 402, code: "ended" });
});
test("a pass is signed for one person, one computer and three days", async () => {
  await paying("c1");
  const { pass } = await s.server.computers.pass("c1", mac(1), true);
  const [body, sig] = pass.split(".").map((p) => Buffer.from(p, "base64url"));
  expect(verify(null, body, createPublicKey(s.publicKey.export({ format: "pem", type: "spki" })), sig)).toBe(true);
  const said = JSON.parse(body.toString());
  expect(said).toMatchObject({ v: 1, user: "c1", computer: mac(1).id, plan: "yearly" });
  expect(said.to - said.from).toBe(3 * 864e5);
});
test("two computers and no third, also when they ask at once", async () => {
  await paying("c2");
  const all = await Promise.allSettled([1, 2, 3, 4, 5].map((n) => s.server.computers.pass("c2", mac(n), true)));
  expect(all.filter((r) => r.status === "fulfilled").length).toBe(2);
  expect((await s.server.computers.of("c2")).length).toBe(2);
  const no = all.find((r) => r.status === "rejected") as PromiseRejectedResult;
  expect(no.reason).toMatchObject({ status: 409, code: "full" });
});
test("one that was removed does not come back by itself, and its place is free", async () => {
  await paying("c3");
  await s.server.computers.pass("c3", mac(1), true);
  await s.server.computers.pass("c3", mac(1), false);
  await s.server.computers.remove("c3", mac(1).id);
  await expect(s.server.computers.pass("c3", mac(1), false)).rejects.toMatchObject({ code: "removed" });
  await s.server.computers.pass("c3", mac(1), true);
});
test("nobody removes somebody else's", async () => {
  await paying("c4");
  await paying("c5");
  await s.server.computers.pass("c4", mac(1), true);
  await s.server.computers.remove("c5", mac(1).id);
  expect((await s.server.computers.of("c4")).length).toBe(1);
  expect(await s.server.computers.of("c5")).toEqual([]);
});
