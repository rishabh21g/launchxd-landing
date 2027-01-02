import { createHash } from "node:crypto";
import { locked, type Db } from "../db";
import type { Env } from "../env";

const AN_HOUR = 5; // links to one address

/** Sends the sign-in link, through Resend. */
export function createMail({ db, mail: { api, key, from } }: { db: Db; mail: Env["mail"] }) {
  /** Whether one more may go to this address. */
  const may = (to: string) => {
    const address = createHash("sha256").update(to.trim().toLowerCase()).digest("hex");
    return locked(db, `mail:${address}`, async (tx) => {
      await tx.query("delete from mail_sent where sent_at < now() - interval '1 hour'");
      if ((await tx.query("select 1 from mail_sent where address = $1", [address])).rows.length >= AN_HOUR) return false;
      await tx.query("insert into mail_sent (address) values ($1)", [address]);
      return true;
    });
  };
  return {
    /** Says nothing when there were too many: the page tells everyone the same. */
    async signInLink(to: string, link: string) {
      if (!(await may(to))) return;
      const r = await fetch(`${api}/emails`, {
        method: "POST",
        headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
        body: JSON.stringify({
          from,
          to: [to],
          subject: "Sign in to LaunchXd",
          text: `Open this link to sign in to LaunchXd:\n\n${link}\n\nIt works once, for 15 minutes. If you did not ask for it, you can ignore this email.`,
          html: `<div style="font-family:sans-serif;font-size:16px;line-height:1.5;color:#141414"><p>Press the button to sign in to LaunchXd.</p><p><a href="${link.replaceAll("&", "&amp;").replaceAll('"', "&quot;")}" style="display:inline-block;background:#141414;color:#fcfcfb;padding:10px 18px;border-radius:10px;text-decoration:none">Sign in</a></p><p style="color:#666">It works once, for 15 minutes. If you did not ask for it, you can ignore this email.</p></div>`,
        }),
        signal: AbortSignal.timeout(10_000),
      });
      if (!r.ok) throw new Error(`The email was not sent: Resend answered ${r.status}`);
    },
  };
}

export type Mail = ReturnType<typeof createMail>;
