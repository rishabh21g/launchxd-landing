import { signedIn } from "@/server/http";

export const GET = signedIn(async ({ on, user }) => ({ computers: await on.computers.of(user.id) }));
