import { createPrivateKey, sign } from "node:crypto";
import type { PlanId } from "../env";

/** How long the app works without hearing from us. It asks every day. */
export const PASS_DAYS = 3;

export type Pass = { v: 1; user: string; computer: string; plan: PlanId; from: number; to: number };

/** `body.signature`, both base64url. The app checks it with the public key that is built into it: cli/editor/pass.mjs in Pro. */
export function createPasses(privateKey: string) {
  const key = createPrivateKey({ key: Buffer.from(privateKey, "base64"), format: "der", type: "pkcs8" });
  if (key.asymmetricKeyType !== "ed25519") throw new Error("PASS_PRIVATE_KEY is not an Ed25519 key. Make one with: bun run keys");
  return (o: { user: string; computer: string; plan: PlanId }, now: number) => {
    const body = Buffer.from(JSON.stringify({ v: 1, ...o, from: now, to: now + PASS_DAYS * 864e5 } satisfies Pass));
    return `${body.toString("base64url")}.${sign(null, body, key).toString("base64url")}`;
  };
}
