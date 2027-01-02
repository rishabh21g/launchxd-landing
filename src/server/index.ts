import { createAuth } from "./auth";
import { createDodo } from "./billing/dodo";
import { createBilling } from "./billing/service";
import { createComputers } from "./computers/service";
import { createDb } from "./db";
import { createDownloads } from "./downloads/github";
import { readEnv, type Env } from "./env";
import { createMail } from "./mail/mail";

/** Puts the parts together. Everything that is asked of the server starts here. */
export function createServer(env: Env) {
  const db = createDb(env.databaseUrl);
  const mail = createMail({ db, mail: env.mail });
  const dodo = createDodo(env.dodo);
  const billing = createBilling({ db, dodo, site: env.site });
  return { env, db, billing, auth: createAuth({ env, db, mail }), computers: createComputers({ db, billing, passKey: env.passKey }), download: createDownloads(env.github) };
}
export type Server = ReturnType<typeof createServer>;

// one for the process, also when a file changes during development
const kept = globalThis as typeof globalThis & { launchxd?: Server | null };

/** Null where only the site runs. */
export const server = (): Server | null => {
  if (kept.launchxd === undefined) {
    const env = readEnv(process.env);
    kept.launchxd = env && createServer(env);
  }
  return kept.launchxd;
};
