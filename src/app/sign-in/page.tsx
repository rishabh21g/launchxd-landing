import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { ownPage, Shell } from "@/components/account/shell";
import { SignIn } from "@/components/account/sign-in";
import { ownPath } from "@/lib/ask";
import { pageServer } from "@/server/session";

export const metadata = ownPage("Sign in");

async function Form({ searchParams }: PageProps<"/sign-in">) {
  const on = await pageServer();
  const q = await searchParams;
  const next = ownPath(String(q.next ?? ""));
  if (await on.auth.api.getSession({ headers: await headers() })) redirect(next);
  return <SignIn google={Boolean(on.env.google)} next={next} failed={Boolean(q.error)} />;
}

export default function Page(props: PageProps<"/sign-in">) {
  return (
    <Shell mood="ready">
      <Form {...props} />
    </Shell>
  );
}
