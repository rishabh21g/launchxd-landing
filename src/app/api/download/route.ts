import { Refusal } from "@/server/errors";
import { signedIn } from "@/server/http";

/** ?arch=arm64 or x64 gives { release, url }. For those who pay. */
export const GET = signedIn(async ({ req, on, user }) => {
  const arch = new URL(req.url).searchParams.get("arch");
  if (arch !== "arm64" && arch !== "x64") throw new Refusal(400, "bad_request", "Say which Mac it is for: arm64 or x64.");
  const { on: paid, subscription } = await on.billing.planOf(user.id);
  if (!paid) throw new Refusal(402, subscription ? "ended" : "no_plan", subscription ? "Your plan has ended." : "You have no plan yet.");
  return on.download(arch);
});
