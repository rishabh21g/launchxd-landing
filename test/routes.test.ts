import { afterAll, beforeAll, expect, test } from "bun:test";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { setup, SITE, type Setup } from "./setup";

let s: Setup;
const releases = fs.mkdtempSync(path.join(os.tmpdir(), "launchxd-releases-"));
const kept = globalThis as unknown as { launchxd?: unknown };
beforeAll(async () => {
  fs.writeFileSync(path.join(releases, "app.json"), JSON.stringify({ version: "1.2.3", macos: "12.0", arm64: { sha256: "a", size: 3 }, x64: { sha256: "b", size: 3 } }));
  fs.writeFileSync(path.join(releases, "LaunchXd-Pro-1.2.3-arm64.zip"), "zip");
  s = await setup({ releases });
  kept.launchxd = s.server;
});
afterAll(async () => {
  delete kept.launchxd;
  fs.rmSync(releases, { recursive: true });
  await s.close();
});

let ip = 0;
/** As a browser on our site, or with a token as an app. Each from an address of its own, unless it is given. */
const ask = async (method: string, at: string, o: { body?: unknown; headers?: Record<string, string> } = {}) => {
  const name = at.split("?")[0].replace("/api/", "");
  const file = name.startsWith("auth/") ? "auth/[...all]" : name.startsWith("computers/") ? "computers/[id]" : name;
  const mod = (await import(`../src/app/api/${file}/route`)) as Record<string, (r: Request) => Promise<Response>>;
  const r = await mod[method](new Request(SITE + at, { method, headers: { origin: SITE, "x-forwarded-for": `10.0.${ip >> 8}.${ip++ & 255}`, ...(o.body !== undefined && { "content-type": "application/json" }), ...o.headers }, body: o.body === undefined ? undefined : JSON.stringify(o.body) }));
  const text = await r.text();
  return { status: r.status, headers: r.headers, body: text.startsWith("{") ? JSON.parse(text) : text };
};
/** Signs in by email, and gives the cookie. */
const signIn = async (email: string) => {
  expect((await ask("POST", "/api/auth/sign-in/magic-link", { body: { email, callbackURL: "/account" } })).status).toBe(200);
  const link = new URL(s.fakes.mails.at(-1)!.link);
  expect(link.pathname).toBe("/sign-in/confirm");
  const r = await ask("GET", `/api/auth/magic-link/verify?${new URLSearchParams({ token: link.searchParams.get("token")!, callbackURL: "/account" })}`);
  expect(r.status).toBe(302);
  return { cookie: r.headers.getSetCookie().map((c) => c.split(";")[0]).join("; "), link };
};
const pay = async (cookie: string) => {
  const { body } = await ask("GET", "/api/auth/get-session", { headers: { cookie } });
  const { sub } = s.fakes.subscribe({ product: "pdt_m", userId: body.user.id });
  const h = s.hook("subscription.active", s.fakes.subs.get(sub));
  const { POST } = await import("../src/app/api/webhooks/dodo/route");
  expect((await POST(new Request(`${SITE}/api/webhooks/dodo`, { method: "POST", ...h }))).status).toBe(200);
  return sub;
};
const device = async () => (await ask("POST", "/api/auth/device/code", { body: { client_id: "launchxd" } })).body;
const token = (code: string) => ask("POST", "/api/auth/device/token", { body: { grant_type: "urn:ietf:params:oauth:grant-type:device_code", device_code: code, client_id: "launchxd" } });

test("nothing is given to who is not signed in", async () => {
  for (const [method, at, body] of [["POST", "/api/checkout", { plan: "monthly" }], ["POST", "/api/portal", {}], ["POST", "/api/pass", {}], ["GET", "/api/computers", undefined], ["DELETE", "/api/computers/x", undefined], ["GET", "/api/download?arch=arm64", undefined]] as const)
    expect([at, (await ask(method, at, { body })).status]).toEqual([at, 401]);
});
test("a webhook without a signature is refused", async () => {
  const { POST } = await import("../src/app/api/webhooks/dodo/route");
  expect((await POST(new Request(`${SITE}/api/webhooks/dodo`, { method: "POST", body: "{}" }))).status).toBe(401);
});
test("a sign-in link works once, and is not in the database as it was sent", async () => {
  const { link } = await signIn("once@example.com");
  const t = link.searchParams.get("token")!;
  const again = await ask("GET", `/api/auth/magic-link/verify?${new URLSearchParams({ token: t, callbackURL: "/account" })}`);
  expect(again.headers.get("location")).toContain("error=INVALID_TOKEN");
  await ask("POST", "/api/auth/sign-in/magic-link", { body: { email: "two@example.com" } });
  const open = new URL(s.fakes.mails.at(-1)!.link).searchParams.get("token")!;
  const rows = JSON.stringify((await s.server.db.query("select * from verification")).rows);
  expect(rows).toContain("two@example.com");
  expect(rows).not.toContain(open);
});
test("a link does not lead to another site", async () => {
  expect((await ask("POST", "/api/auth/sign-in/magic-link", { body: { email: "a@example.com", callbackURL: "https://evil.example" } })).status).toBe(403);
});
test("nobody's inbox is filled, from however many places it is tried", async () => {
  for (let i = 0; i < 8; i++) expect((await ask("POST", "/api/auth/sign-in/magic-link", { body: { email: "flood@example.com" } })).status).toBe(200);
  expect(s.fakes.mails.filter((m) => m.to === "flood@example.com").length).toBe(5);
});
test("one place cannot try without end", async () => {
  const headers = { "x-forwarded-for": "192.0.2.1" };
  const got = [];
  for (let i = 0; i < 7; i++) got.push((await ask("POST", "/api/auth/sign-in/magic-link", { body: { email: `r${i}@example.com` }, headers })).status);
  expect(got.at(-1)).toBe(429);
});
test("another site cannot use the cookie", async () => {
  const { cookie } = await signIn("csrf@example.com");
  expect((await ask("POST", "/api/checkout", { body: { plan: "monthly" }, headers: { cookie, origin: "https://evil.example" } })).status).toBe(403);
  const r = await ask("POST", "/api/checkout", { body: { plan: "monthly" }, headers: { cookie } });
  expect([r.status, r.body.url.includes("/pay/")]).toEqual([200, true]);
  expect((await ask("POST", "/api/checkout", { body: { plan: "lifetime" }, headers: { cookie } })).status).toBe(400);
});
test("an app is signed in only after a yes, and then gets its pass and the download", async () => {
  const { cookie } = await signIn("mac@example.com");
  expect((await ask("POST", "/api/auth/device/code", { body: { client_id: "another" } })).status).toBe(400);
  const d = await device();
  expect(d.verification_uri_complete).toBe(`${SITE}/device?user_code=${d.user_code}`);
  expect((await token(d.device_code)).body.error).toBe("authorization_pending");
  expect((await ask("POST", "/api/auth/device/approve", { body: { userCode: d.user_code } })).status).toBe(401);
  await ask("GET", `/api/auth/device?user_code=${d.user_code}`, { headers: { cookie } });
  expect((await ask("POST", "/api/auth/device/approve", { body: { userCode: d.user_code }, headers: { cookie } })).status).toBe(200);
  await s.server.db.query(`update "deviceCode" set "lastPolledAt" = null`);
  const { access_token } = (await token(d.device_code)).body;
  const headers = { authorization: `Bearer ${access_token}`, origin: "" };
  const computer = { id: "a".repeat(64), name: "My Mac" };
  expect((await ask("GET", "/api/download?arch=arm64", { headers })).status).toBe(402);
  expect((await ask("POST", "/api/pass", { headers, body: { computer, add: true } })).status).toBe(402);
  await pay(cookie);
  expect((await ask("POST", "/api/pass", { headers, body: { computer, add: true } })).body).toMatchObject({ plan: "monthly" });
  expect((await ask("POST", "/api/pass", { headers, body: { computer: { id: "../x", name: "x" }, add: true } })).status).toBe(400);
  const got = (await ask("GET", "/api/download?arch=arm64", { headers })).body;
  expect(got.release).toEqual({ version: "1.2.3", macos: "12.0", arm64: { sha256: "a", size: 3 } });
  expect(await (await fetch(got.url)).text()).toBe("zip");
  expect((await ask("DELETE", `/api/computers/${computer.id}`, { headers: { cookie } })).status).toBe(200);
  expect((await ask("POST", "/api/pass", { headers, body: { computer } })).body.error).toBe("removed");
  await ask("POST", "/api/auth/sign-out", { headers: { ...headers, origin: SITE }, body: {} });
  expect((await ask("POST", "/api/pass", { headers, body: { computer, add: true } })).status).toBe(401);
});
test("a no is a no", async () => {
  const { cookie } = await signIn("no@example.com");
  const d = await device();
  await ask("GET", `/api/auth/device?user_code=${d.user_code}`, { headers: { cookie } });
  await ask("POST", "/api/auth/device/deny", { body: { userCode: d.user_code }, headers: { cookie } });
  expect((await token(d.device_code)).body.error).toBe("access_denied");
});
test("a refusal is known also when another copy of its class made it", async () => {
  const { route } = await import("../src/server/http");
  const other = Object.assign(new Error("Your plan has ended."), { name: "Refusal", status: 402, code: "ended", more: {} });
  const r = await route(async () => { throw other; })(new Request(`${SITE}/api/pass`));
  expect([r.status, (await r.json()).error]).toEqual([402, "ended"]);
});
test("without settings there is only the site", async () => {
  kept.launchxd = null;
  expect((await ask("GET", "/api/health")).status).toBe(503);
  kept.launchxd = s.server;
  expect((await ask("GET", "/api/health")).status).toBe(200);
});
