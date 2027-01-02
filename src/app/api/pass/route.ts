import { Refusal } from "@/server/errors";
import { bodyOf, signedIn } from "@/server/http";

/** { computer: { id, name }, add? } gives { pass, plan }. */
export const POST = signedIn(async ({ req, on, user }) => {
  const { computer, add } = await bodyOf(req);
  const { id, name } = (computer ?? {}) as { id?: unknown; name?: unknown };
  if (typeof id !== "string" || !/^[0-9a-f]{64}$/.test(id) || typeof name !== "string" || !name.trim()) throw new Refusal(400, "bad_request", "That computer was not understood.");
  return on.computers.pass(user.id, { id, name: name.trim().slice(0, 60) }, add === true);
});
