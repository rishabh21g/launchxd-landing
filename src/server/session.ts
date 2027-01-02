import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import { server } from ".";

/** For a page: the server, or "not found" where only the site runs. Asked for on each request, never while the site is built. */
export async function pageServer() {
  await connection();
  return server() ?? notFound();
}

/** For a page: who is signed in, or the way to sign in and back. */
export async function pageUser(back: string) {
  const on = await pageServer();
  const session = await on.auth.api.getSession({ headers: await headers() });
  if (!session) redirect(`/sign-in?${new URLSearchParams({ next: back })}`);
  return { on, user: session.user };
}
