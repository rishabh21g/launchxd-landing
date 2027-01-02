import { redirect } from "next/navigation";
import { Note, ownPage, Shell, Title } from "@/components/account/shell";
import { Button } from "@/components/ui/button";
import { ownPath } from "@/lib/ask";
import { pageServer } from "@/server/session";

export const metadata = ownPage("Sign in");

/** Where the emailed link leads. Opening it does nothing yet: only the button uses the link up. */
async function Confirm({ searchParams }: PageProps<"/sign-in/confirm">) {
  await pageServer();
  const { token, next } = await searchParams;
  if (typeof token !== "string") redirect("/sign-in");
  return (
    <>
      <Title>You are almost in</Title>
      <Note>Press the button to sign in on this device.</Note>
      <form action="/api/auth/magic-link/verify" className="mt-8 grid">
        <input type="hidden" name="token" value={token} />
        <input type="hidden" name="callbackURL" value={ownPath(String(next ?? ""))} />
        <input type="hidden" name="errorCallbackURL" value="/sign-in" />
        <Button type="submit" size="lg">
          Sign in
        </Button>
      </form>
    </>
  );
}

export default function Page(props: PageProps<"/sign-in/confirm">) {
  return (
    <Shell mood="ready">
      <Confirm {...props} />
    </Shell>
  );
}
