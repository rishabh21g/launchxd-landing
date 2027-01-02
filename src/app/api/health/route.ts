import { route } from "@/server/http";

export const GET = route(async ({ on }) => {
  await on.db.query("select 1");
  return { ok: true };
});
