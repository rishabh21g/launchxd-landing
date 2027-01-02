import { generateKeyPairSync, randomBytes } from "node:crypto";
import { Client } from "pg";
import { startFakes } from "../scripts/fakes";
import { createServer } from "../src/server";
import { readEnv, type Env } from "../src/server/env";
import { migrate } from "../src/server/migrate";

const ADMIN = process.env.TEST_DATABASE_URL ?? "postgres://launchxd:launchxd@127.0.0.1:5439/launchxd";
export const KEY = "dodo_test_key.secret";
export const SECRET = `whsec_${Buffer.from("a secret of thirty-two characters").toString("base64")}`;
export const SITE = "http://localhost:3000";

/** A server on a database of its own, with stand-ins for everything outside. */
export async function setup(o: { now?: () => number; releases?: string } = {}) {
  const name = `test_${randomBytes(6).toString("hex")}`;
  const admin = new Client({ connectionString: ADMIN });
  await admin.connect();
  await admin.query(`create database ${name}`);
  const url = new URL(ADMIN);
  url.pathname = `/${name}`;
  const port = 20_000 + Math.floor(Math.random() * 20_000);
  const { privateKey, publicKey } = generateKeyPairSync("ed25519");
  const env = readEnv({
    NEXT_PUBLIC_SITE_URL: SITE,
    DATABASE_URL: url.href,
    BETTER_AUTH_SECRET: "x".repeat(40),
    PASS_PRIVATE_KEY: privateKey.export({ format: "der", type: "pkcs8" }).toString("base64"),
    DODO_API_KEY: KEY,
    DODO_WEBHOOK_SECRET: SECRET,
    DODO_PRODUCT_MONTHLY: "pdt_m",
    DODO_PRODUCT_YEARLY: "pdt_y",
    FAKES: "dodo,email,github",
    FAKES_URL: `http://127.0.0.1:${port}`,
  }) as Env;
  // the webhooks it sends by itself go nowhere: each test hands them over, in the order it wants
  const fakes = startFakes({ port, site: "http://127.0.0.1:9", key: KEY, secret: SECRET, releases: o.releases });
  const server = createServer(env);
  await migrate({ db: server.db, auth: server.auth, folder: new URL("../migrations", import.meta.url).pathname });

  const person = async (id: string) => {
    const user = { id, email: `${id}@example.com`, name: id };
    await server.db.query(`insert into "user" (id, email, name, "emailVerified", "createdAt", "updatedAt") values ($1, $2, $3, true, now(), now())`, [user.id, user.email, user.name]);
    return user;
  };
  const hook = (type: string, data: unknown, event?: string, at?: number) => {
    const body = JSON.stringify({ type, data });
    return { body, headers: new Headers(fakes.signed(body, event, at)) };
  };
  const close = async () => {
    fakes.stop();
    await server.db.end();
    await admin.query(`drop database ${name} with (force)`);
    await admin.end();
  };
  return { env, server, fakes, publicKey, person, hook, close };
}
export type Setup = Awaited<ReturnType<typeof setup>>;
