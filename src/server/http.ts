import { server, type Server } from ".";
import { Refusal } from "./errors";

export type Person = { id: string; email: string; name: string };
type Ask = { req: Request; on: Server };

const answer = (status: number, body: unknown) => Response.json(body, { status, headers: { "cache-control": "no-store" } });

/** Every route of ours: says no where there is no server, and tells refusals apart from our own faults, which are only logged. */
export const route =
  (work: (ask: Ask) => Promise<unknown>) =>
  async (req: Request): Promise<Response> => {
    // read first, so that nothing of this is made while the site is built
    const from = new URL(req.url).pathname;
    const on = server();
    if (!on) return answer(503, { error: "off", message: "LaunchXd Pro is not on sale yet." });
    try {
      return answer(200, (await work({ req, on })) ?? {});
    } catch (e) {
      if (Refusal.is(e)) return answer(e.status, { error: e.code, message: e.message, ...e.more });
      console.error(`${req.method} ${from} failed:`, e);
      return answer(500, { error: "failed", message: "Something went wrong on our side. Try again in a minute." });
    }
  };

/** The same, for somebody who is signed in: with the site's cookie, or as an app with its token. */
export const signedIn = (work: (ask: Ask & { user: Person }) => Promise<unknown>) =>
  route(async ({ req, on }) => {
    // another site can make a browser send our cookie along, but not say that it is us
    if (req.method !== "GET" && !req.headers.has("authorization") && req.headers.get("origin") !== on.env.site) throw new Refusal(403, "bad_origin", "That did not come from our site.");
    const session = await on.auth.api.getSession({ headers: req.headers });
    if (!session) throw new Refusal(401, "signed_out", "Sign in first.");
    const { id, email, name } = session.user;
    return work({ req, on, user: { id, email, name } });
  });

export const bodyOf = async (req: Request): Promise<Record<string, unknown>> => {
  const b: unknown = await req.json().catch(() => null);
  if (!b || typeof b !== "object" || Array.isArray(b)) throw new Refusal(400, "bad_request", "That was not understood.");
  return b as Record<string, unknown>;
};
