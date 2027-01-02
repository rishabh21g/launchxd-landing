import { signedIn } from "@/server/http";

export const DELETE = signedIn(async ({ req, on, user }) => on.computers.remove(user.id, decodeURIComponent(new URL(req.url).pathname.split("/").pop() ?? "")));
