import { Pool, type PoolClient } from "pg";

export type Db = Pool;
export type Tx = PoolClient;

export const createDb = (connectionString: string): Db => new Pool({ connectionString, max: 10, connectionTimeoutMillis: 10_000 });

/** Does `work` in one transaction, alone for `key`: whoever comes with the same key meanwhile waits for it. */
export async function locked<T>(db: Db, key: string, work: (tx: Tx) => Promise<T>): Promise<T> {
  const tx = await db.connect();
  try {
    await tx.query("begin");
    await tx.query("select pg_advisory_xact_lock(hashtextextended($1, 0))", [key]);
    const out = await work(tx);
    await tx.query("commit");
    return out;
  } catch (e) {
    await tx.query("rollback").catch(() => {});
    throw e;
  } finally {
    tx.release();
  }
}
