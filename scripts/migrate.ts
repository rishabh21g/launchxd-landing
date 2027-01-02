// bun run db:migrate: brings the database of DATABASE_URL up to date.
import path from "node:path";
import { server } from "../src/server";
import { migrate } from "../src/server/migrate";

try {
  const on = server();
  if (!on) throw new Error("DATABASE_URL and the other settings are not set. See .env.example.");
  const { host, pathname } = new URL(on.env.databaseUrl);
  console.log(`Database ${pathname.slice(1)} on ${host}`);
  const done = await migrate({ db: on.db, auth: on.auth, folder: path.resolve("migrations") });
  console.log(done.length ? done.map((d) => `  ${d}`).join("\n") : "  Up to date.");
  await on.db.end();
} catch (e) {
  console.error((e as Error).message);
  process.exit(1);
}
