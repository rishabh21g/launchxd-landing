import type { Billing } from "../billing/service";
import { locked, type Db, type Tx } from "../db";
import { Refusal } from "../errors";
import { createPasses } from "./pass";

export const LIMIT = 2;
export type Computer = { id: string; name: string; addedAt: Date; seenAt: Date };

const list = async (db: Db | Tx, userId: string): Promise<Computer[]> => (await db.query(`select id, name, added_at "addedAt", seen_at "seenAt" from computer where user_id = $1 order by added_at`, [userId])).rows;

export function createComputers({ db, billing, passKey, now = Date.now }: { db: Db; billing: Billing; passKey: string; now?: () => number }) {
  const pass = createPasses(passKey);
  return {
    of: (userId: string) => list(db, userId),
    async remove(userId: string, id: string) {
      await db.query("delete from computer where user_id = $1 and id = $2", [userId, id]);
    },

    /**
     * A pass for one computer. `add` is set when someone signs in on it, and only then may it take a place: one that was removed
     * on the account page does not come back by itself.
     */
    async pass(userId: string, computer: { id: string; name: string }, add: boolean) {
      const { on, subscription } = await billing.planOf(userId);
      if (!on || !subscription) throw new Refusal(402, subscription ? "ended" : "no_plan", subscription ? "Your plan has ended." : "You have no plan yet.");
      await locked(db, `computers:${userId}`, async (tx) => {
        const seen = await tx.query("update computer set seen_at = now(), name = $3 where user_id = $1 and id = $2", [userId, computer.id, computer.name]);
        if (seen.rowCount) return;
        if (!add) throw new Refusal(409, "removed", "This computer was removed from your account. Sign in again to use it.");
        const all = await list(tx, userId);
        if (all.length >= LIMIT) throw new Refusal(409, "full", `Your plan is in use on ${LIMIT} computers: ${all.map((c) => c.name).join(" and ")}. Remove one on your account page.`);
        await tx.query("insert into computer (user_id, id, name) values ($1, $2, $3)", [userId, computer.id, computer.name]);
      });
      return { pass: pass({ user: userId, computer: computer.id, plan: subscription.plan }, now()), plan: subscription.plan };
    },
  };
}

export type Computers = ReturnType<typeof createComputers>;
