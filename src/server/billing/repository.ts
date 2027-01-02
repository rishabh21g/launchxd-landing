import type { Db, Tx } from "../db";
import type { PlanId } from "../env";

export type Subscription = { id: string; userId: string; customerId: string; plan: PlanId; status: string; periodStart: Date | null; periodEnd: Date | null; endsAtPeriodEnd: boolean; refunded: boolean; createdAt: Date; syncedAt: Date };
export type Checkout = { sessionId: string; plan: PlanId; url: string; expiresAt: Date };

const COLUMNS = `id, user_id "userId", customer_id "customerId", plan, status, period_start "periodStart", period_end "periodEnd", ends_at_period_end "endsAtPeriodEnd", refunded, created_at "createdAt", synced_at "syncedAt"`;

export const subscriptions = {
  /** The newest first. */
  async of(db: Db | Tx, userId: string): Promise<Subscription[]> {
    return (await db.query(`select ${COLUMNS} from subscription where user_id = $1 order by created_at desc`, [userId])).rows;
  },
  async save(db: Db | Tx, s: Omit<Subscription, "syncedAt">) {
    await db.query(
      `insert into subscription (id, user_id, customer_id, plan, status, period_start, period_end, ends_at_period_end, refunded, created_at)
       values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
       on conflict (id) do update set customer_id = excluded.customer_id, plan = excluded.plan, status = excluded.status, period_start = excluded.period_start,
         period_end = excluded.period_end, ends_at_period_end = excluded.ends_at_period_end, refunded = excluded.refunded, synced_at = now()`,
      [s.id, s.userId, s.customerId, s.plan, s.status, s.periodStart, s.periodEnd, s.endsAtPeriodEnd, s.refunded, s.createdAt],
    );
  },
};

export const checkouts = {
  async of(db: Db | Tx, userId: string): Promise<Checkout | null> {
    return (await db.query(`select session_id "sessionId", plan, url, expires_at "expiresAt" from checkout where user_id = $1`, [userId])).rows[0] ?? null;
  },
  async save(db: Db | Tx, userId: string, c: Checkout) {
    await db.query(
      `insert into checkout (user_id, session_id, plan, url, expires_at) values ($1, $2, $3, $4, $5)
       on conflict (user_id) do update set session_id = excluded.session_id, plan = excluded.plan, url = excluded.url, expires_at = excluded.expires_at`,
      [userId, c.sessionId, c.plan, c.url, c.expiresAt],
    );
  },
  async drop(db: Db | Tx, userId: string) {
    await db.query("delete from checkout where user_id = $1", [userId]);
  },
};

export const events = {
  async handled(db: Db | Tx, id: string) {
    return (await db.query("select 1 from webhook_event where id = $1", [id])).rowCount === 1;
  },
  async done(db: Db | Tx, id: string, type: string) {
    await db.query("insert into webhook_event (id, type) values ($1, $2) on conflict do nothing", [id, type]);
  },
};

export const userExists = async (db: Db | Tx, id: string) => (await db.query(`select 1 from "user" where id = $1`, [id])).rowCount === 1;
