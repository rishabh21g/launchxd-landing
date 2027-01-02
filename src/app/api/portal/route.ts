import { signedIn } from "@/server/http";

export const POST = signedIn(async ({ on, user }) => ({ url: await on.billing.portal(user.id) }));
