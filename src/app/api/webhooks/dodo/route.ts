import { route } from "@/server/http";

// the signature is over the body exactly as it came, so it is read as text
export const POST = route(async ({ req, on }) => on.billing.webhook(await req.text(), req.headers));
