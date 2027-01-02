"use client";

import { useState, type FormEvent } from "react";
import { Note, Panel, Title, Wrong } from "@/components/account/shell";
import { Button } from "@/components/ui/button";
import { ask } from "@/lib/ask";

/** Signs in an app or a terminal, once the person says that the code is theirs. */
export function Device({ email, given }: { email: string; given: string }) {
  const [code, setCode] = useState(given);
  const [state, setState] = useState<"ask" | "yes" | "no">("ask");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const say = async (yes: boolean) => {
    setBusy(true);
    setError("");
    // looking a code up ties it to this account, and only then may it be answered
    const seen = await ask("GET", `/api/auth/device?${new URLSearchParams({ user_code: code.trim() })}`);
    const r = seen.ok ? await ask("POST", `/api/auth/device/${yes ? "approve" : "deny"}`, { userCode: code.trim() }) : seen;
    setBusy(false);
    if (!r.ok) return setError("That code is not right, or is too old. Start again in LaunchXd.");
    setState(yes ? "yes" : "no");
  };

  if (state !== "ask")
    return (
      <div role="status">
        <Title>{state === "yes" ? "You are signed in" : "Nothing was signed in"}</Title>
        <Note>{state === "yes" ? "Go back to LaunchXd. You can close this page." : "If you did not start this, there is nothing else to do."}</Note>
      </div>
    );
  return (
    <>
      <Title>Is this your code?</Title>
      <Note>It must be the same as the one LaunchXd shows you.</Note>
      <form
        onSubmit={(e: FormEvent) => {
          e.preventDefault();
          void say(true);
        }}
      >
        <Panel>
          <label htmlFor="code" className="sr-only">
            Code
          </label>
          <input id="code" value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} required maxLength={20} autoComplete="off" spellCheck={false} placeholder="XXXXXXXX" className="focus-ring w-full rounded-lg bg-transparent text-center font-mono text-3xl tracking-[0.15em] placeholder:text-muted-foreground" />
        </Panel>
        <p className="mt-4 text-sm text-muted-foreground">This signs LaunchXd in as {email}. If somebody sent you here with a code, say no.</p>
        <div className="mt-6 grid grid-cols-2 gap-3">
          <Button variant="secondary" size="lg" disabled={busy || !code.trim()} onClick={() => void say(false)}>
            No
          </Button>
          <Button type="submit" size="lg" disabled={busy || !code.trim()}>
            Yes, sign in
          </Button>
        </div>
      </form>
      <Wrong>{error}</Wrong>
    </>
  );
}
