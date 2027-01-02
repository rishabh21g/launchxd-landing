type Answer = { ok: true; body: Record<string, unknown> } | { ok: false; error: string };

/** Asks our own server, and gives what to tell the person when it says no. */
export async function ask(method: "GET" | "POST" | "DELETE", path: string, body?: unknown): Promise<Answer> {
  try {
    const r = await fetch(path, { method, headers: body === undefined ? {} : { "content-type": "application/json" }, body: body === undefined ? undefined : JSON.stringify(body) });
    const said = ((await r.json().catch(() => null)) ?? {}) as Record<string, unknown>;
    if (r.ok) return { ok: true, body: said };
    if (r.status === 429) return { ok: false, error: "That was a lot of tries. Wait a minute, then try again." };
    return { ok: false, error: String(said.message ?? said.error_description ?? "Something went wrong. Try again.") };
  } catch {
    return { ok: false, error: "You seem to be offline. Check your connection and try again." };
  }
}

/** Only a page of this site: whatever comes in an address may have been written by anybody. */
export function ownPath(to: string | null | undefined) {
  if (!to?.startsWith("/")) return "/account";
  const url = new URL(to, "http://own");
  return url.origin === "http://own" && !to.includes("\\") ? `${url.pathname}${url.search}` : "/account";
}
