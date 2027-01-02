import { isPlan } from "@/server/env";
import { Refusal } from "@/server/errors";
import { bodyOf, signedIn } from "@/server/http";

export const POST = signedIn(async ({ req, on, user }) => {
  const { plan } = await bodyOf(req);
  if (!isPlan(plan)) throw new Refusal(400, "bad_request", "Choose monthly or yearly.");
  return { url: await on.billing.checkout(user, plan) };
});
