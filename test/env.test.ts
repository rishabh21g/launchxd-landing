import { expect, test } from "bun:test";
import { readEnv } from "../src/server/env";

const full = { NODE_ENV: "production", NEXT_PUBLIC_SITE_URL: "https://launchxd.example", DATABASE_URL: "postgres://x", BETTER_AUTH_SECRET: "x".repeat(32), PASS_PRIVATE_KEY: "k", DODO_MODE: "live", DODO_API_KEY: "dodo_live_a.b", DODO_WEBHOOK_SECRET: "whsec_a", DODO_PRODUCT_MONTHLY: "m", DODO_PRODUCT_YEARLY: "y", GOOGLE_CLIENT_ID: "g", GOOGLE_CLIENT_SECRET: "s", RESEND_API_KEY: "r", MAIL_FROM: "a@b.c", GITHUB_TOKEN: "t", RELEASES_REPO: "o/r" };

test("only the site runs when nothing is set, or only its address", () => {
  expect(readEnv({})).toBeNull();
  expect(readEnv({ NEXT_PUBLIC_SITE_URL: "https://a.b", NODE_ENV: "production" })).toBeNull();
});
test("live and test mode go to Dodo's own addresses", () => {
  expect(readEnv(full)?.dodo.api).toBe("https://live.dodopayments.com");
  expect(readEnv({ ...full, DODO_MODE: "test", DODO_API_KEY: "dodo_test_a.b" })?.dodo.api).toBe("https://test.dodopayments.com");
});
test("every missing setting is named", () => {
  for (const k of Object.keys(full).filter((k) => !["NODE_ENV", "DODO_MODE"].includes(k))) expect(() => readEnv({ ...full, [k]: undefined })).toThrow(k);
  expect(() => readEnv({ ...full, DODO_MODE: undefined })).toThrow("DODO_MODE");
});
test("production refuses stand-ins, a plain address and a key of the other mode", () => {
  expect(() => readEnv({ ...full, FAKES: "dodo" })).toThrow("FAKES is set in production");
  expect(() => readEnv({ ...full, NEXT_PUBLIC_SITE_URL: "http://a.b" })).toThrow("https");
  expect(() => readEnv({ ...full, DODO_API_KEY: "dodo_test_a.b" })).toThrow("test key");
  expect(() => readEnv({ ...full, DODO_MODE: "test" })).toThrow("live key");
});
