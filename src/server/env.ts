/**
 * The server's settings, all from the environment. With none of them set there is no server at all: the site works, the pages of
 * accounts are not found, and the API answers 503. With some set, all must be, and the check at start names what is missing.
 */
export const PLAN_IDS = ["monthly", "yearly"] as const;
export type PlanId = (typeof PLAN_IDS)[number];
export const isPlan = (v: unknown): v is PlanId => PLAN_IDS.includes(v as PlanId);

const FAKEABLE = ["dodo", "email", "github"] as const;
type Fakeable = (typeof FAKEABLE)[number];

const ALWAYS = ["DATABASE_URL", "NEXT_PUBLIC_SITE_URL", "BETTER_AUTH_SECRET", "PASS_PRIVATE_KEY", "DODO_PRODUCT_MONTHLY", "DODO_PRODUCT_YEARLY", "DODO_API_KEY", "DODO_WEBHOOK_SECRET"];
const UNLESS_FAKE: Record<Fakeable, string[]> = { dodo: ["DODO_MODE"], email: ["RESEND_API_KEY", "MAIL_FROM"], github: ["GITHUB_TOKEN", "RELEASES_REPO"] };
const DODO = { test: "https://test.dodopayments.com", live: "https://live.dodopayments.com" };

export class BadEnv extends Error {}

type Vars = Record<string, string | undefined>;

export function readEnv(vars: Vars) {
  // the site's address alone is also set where only the site runs
  if (![...ALWAYS, ...Object.values(UNLESS_FAKE).flat(), "FAKES"].some((k) => k !== "NEXT_PUBLIC_SITE_URL" && vars[k])) return null;

  const fakes = (vars.FAKES ?? "").split(",").map((f) => f.trim()).filter(Boolean);
  const unknown = fakes.find((f) => !FAKEABLE.includes(f as Fakeable));
  if (unknown) throw new BadEnv(`FAKES holds "${unknown}". It can hold ${FAKEABLE.join(", ")}.`);
  if (fakes.length && vars.NODE_ENV === "production") throw new BadEnv("FAKES is set in production. Remove it.");
  const fake = (f: Fakeable) => fakes.includes(f);

  const missing = [...ALWAYS, ...FAKEABLE.flatMap((f) => (fake(f) ? [] : UNLESS_FAKE[f]))].filter((k) => !vars[k]);
  if (!vars.GOOGLE_CLIENT_ID !== !vars.GOOGLE_CLIENT_SECRET) missing.push(vars.GOOGLE_CLIENT_ID ? "GOOGLE_CLIENT_SECRET" : "GOOGLE_CLIENT_ID");
  if (vars.NODE_ENV === "production" && !vars.GOOGLE_CLIENT_ID && !missing.includes("GOOGLE_CLIENT_ID")) missing.push("GOOGLE_CLIENT_ID", "GOOGLE_CLIENT_SECRET");
  if (missing.length) throw new BadEnv(`These settings are missing: ${missing.join(", ")}. See .env.example.`);

  const get = (k: string) => vars[k] as string;
  const mode = vars.DODO_MODE;
  if (!fake("dodo") && mode !== "test" && mode !== "live") throw new BadEnv("DODO_MODE must be test or live.");
  const key = get("DODO_API_KEY");
  // a key says which mode it is for, so a mix-up is found now and not at the first payment
  const other = mode === "live" ? "test" : "live";
  if (!fake("dodo") && key.startsWith(`dodo_${other}_`)) throw new BadEnv(`DODO_API_KEY is a ${other} key, but DODO_MODE is ${mode}.`);
  if (get("DODO_PRODUCT_MONTHLY") === get("DODO_PRODUCT_YEARLY")) throw new BadEnv("DODO_PRODUCT_MONTHLY and DODO_PRODUCT_YEARLY are the same product.");
  if (get("BETTER_AUTH_SECRET").length < 32) throw new BadEnv("BETTER_AUTH_SECRET needs 32 characters or more.");
  const site = new URL(get("NEXT_PUBLIC_SITE_URL")).origin;
  if (vars.NODE_ENV === "production" && !site.startsWith("https://")) throw new BadEnv("NEXT_PUBLIC_SITE_URL must start with https:// in production.");

  const fakesAt = vars.FAKES_URL ?? "http://127.0.0.1:4910";
  return {
    site,
    databaseUrl: get("DATABASE_URL"),
    authSecret: get("BETTER_AUTH_SECRET"),
    passKey: get("PASS_PRIVATE_KEY"),
    google: vars.GOOGLE_CLIENT_ID ? { clientId: get("GOOGLE_CLIENT_ID"), clientSecret: get("GOOGLE_CLIENT_SECRET") } : null,
    dodo: {
      api: fake("dodo") ? `${fakesAt}/dodo` : DODO[mode as keyof typeof DODO],
      key,
      webhookSecret: get("DODO_WEBHOOK_SECRET"),
      products: { monthly: get("DODO_PRODUCT_MONTHLY"), yearly: get("DODO_PRODUCT_YEARLY") } satisfies Record<PlanId, string>,
    },
    mail: { api: fake("email") ? `${fakesAt}/resend` : "https://api.resend.com", key: vars.RESEND_API_KEY ?? "fake", from: vars.MAIL_FROM ?? "LaunchXd <fake@localhost>" },
    github: { api: fake("github") ? `${fakesAt}/github` : "https://api.github.com", token: vars.GITHUB_TOKEN ?? "fake", repo: vars.RELEASES_REPO ?? "fake/releases" },
  };
}

export type Env = NonNullable<ReturnType<typeof readEnv>>;
