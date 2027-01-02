"use client";

import { useState, type FormEvent } from "react";
import { Note, Title, Wrong } from "@/components/account/shell";
import { Button } from "@/components/ui/button";
import { ask } from "@/lib/ask";

export function SignIn({ google, next, failed }: { google: boolean; next: string; failed: boolean }) {
  const [sent, setSent] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(failed ? "That link was used already, or is too old. Ask for a new one." : "");

  const email = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const to = String(new FormData(e.currentTarget).get("email")).trim();
    setBusy(true);
    const r = await ask("POST", "/api/auth/sign-in/magic-link", { email: to, callbackURL: next });
    setBusy(false);
    if (!r.ok) return setError(r.error);
    setError("");
    setSent(to);
  };
  const withGoogle = async () => {
    setBusy(true);
    const r = await ask("POST", "/api/auth/sign-in/social", { provider: "google", callbackURL: next, errorCallbackURL: "/sign-in" });
    if (r.ok && typeof r.body.url === "string") return window.location.assign(r.body.url);
    setBusy(false);
    setError(r.ok ? "Google could not be opened. Try again." : r.error);
  };

  if (sent)
    return (
      <div role="status">
        <Title>Check your email</Title>
        <Note>If {sent} is right, a link is on its way. It works once, for 15 minutes.</Note>
        <div className="mt-6 flex justify-center">
          <Button variant="ghost" onClick={() => setSent(null)}>
            Use another address
          </Button>
        </div>
      </div>
    );
  return (
    <>
      <Title>Sign in to LaunchXd</Title>
      <Note>New here? This makes your account too.</Note>
      <div className="mt-8 grid gap-4">
        {google && (
          <>
            <Button variant="secondary" size="lg" disabled={busy} onClick={withGoogle}>
              Continue with Google
            </Button>
            <p className="text-center text-sm text-muted-foreground">or</p>
          </>
        )}
        <form onSubmit={email} className="grid gap-3">
          <label htmlFor="email" className="text-sm font-medium">
            Email
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" maxLength={254} placeholder="you@example.com" className="focus-ring h-11 rounded-lg bg-fill px-3.5 text-base placeholder:text-muted-foreground" />
          <Button type="submit" size="lg" disabled={busy}>
            Email me a link
          </Button>
        </form>
      </div>
      <Wrong>{error}</Wrong>
    </>
  );
}
