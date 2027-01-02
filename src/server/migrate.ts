import fs from "node:fs/promises";
import path from "node:path";
import { getMigrations } from "better-auth/db/migration";
import type { Auth } from "./auth";
import { locked, type Db } from "./db";

/** Brings the database up to date: Better Auth's tables first, then ours, each file of `folder` once and in order. */
export async function migrate({ db, auth, folder }: { db: Db; auth: Auth; folder: string }) {
  const done: string[] = [];
  const { runMigrations, toBeCreated, toBeAdded } = await getMigrations(auth.options);
  await runMigrations();
  done.push(...[...toBeCreated, ...toBeAdded].map(({ table }) => `auth: ${table}`));
  await db.query("create table if not exists migration (name text primary key, run_at timestamptz not null default now())");
  for (const name of (await fs.readdir(folder)).filter((f) => f.endsWith(".sql")).sort()) {
    await locked(db, "migrate", async (tx) => {
      if ((await tx.query("select 1 from migration where name = $1", [name])).rowCount) return;
      await tx.query(await fs.readFile(path.join(folder, name), "utf8"));
      await tx.query("insert into migration (name) values ($1)", [name]);
      done.push(name);
    });
  }
  return done;
}
