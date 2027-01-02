import type { Env } from "../env";

/** The newest LaunchXd Pro, from a private repository that holds only its releases. */

type Asset = { id: number; name: string };
type About = { version: string; macos: string } & Record<"arm64" | "x64", { sha256: string; size: number }>;
export type Arch = "arm64" | "x64";

export function createDownloads({ api, token, repo }: Env["github"]) {
  const get = (path: string, accept: string, redirect: RequestRedirect = "follow") =>
    fetch(`${api}/repos/${repo}/releases${path}`, {
      headers: { accept, authorization: `Bearer ${token}`, "x-github-api-version": "2022-11-28", "user-agent": "launchxd" },
      redirect,
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
  const must = (r: Response) => {
    if (r.status >= 400) throw new Error(`GitHub answered ${r.status} about the releases`);
    return r;
  };

  /** What the newest version is, and a link to it that works for a few minutes. */
  return async (arch: Arch) => {
    const { assets } = (await must(await get("/latest", "application/vnd.github+json")).json()) as { assets: Asset[] };
    const find = (name: string) => {
      const a = assets.find((x) => x.name === name);
      if (!a) throw new Error(`The newest release has no ${name}`);
      return a;
    };
    const release = (await must(await get(`/assets/${find("app.json").id}`, "application/octet-stream")).json()) as About;
    const zip = find(`LaunchXd-Pro-${release.version}-${arch}.zip`);
    // not followed: whoever downloads goes there themselves, and our token stays here
    const url = must(await get(`/assets/${zip.id}`, "application/octet-stream", "manual")).headers.get("location");
    if (!url) throw new Error("GitHub gave no link to the download");
    return { release: { version: release.version, macos: release.macos, [arch]: release[arch] }, url };
  };
}
