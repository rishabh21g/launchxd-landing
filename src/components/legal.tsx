import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

type Part = { title: string; says: readonly string[] };

// a draft until the owner has read it: nobody is led here, and search engines leave it alone
export const draft = (title: string): Metadata => ({ title: `${title} | LaunchXd`, robots: { index: false, follow: false } });

export function Legal({ title, parts }: { title: string; parts: readonly Part[] }) {
  return (
    <>
      <SiteHeader mood="ready" />
      <main className="gutter pt-36 pb-24 sm:pt-44">
        <div className="mx-auto max-w-[68ch]">
          <h1 className="font-heading text-title font-medium">{title}</h1>
          <p className="mt-4 text-muted-foreground">Draft of 2 January 2027. Not in force yet.</p>
          {parts.map((p) => (
            <section key={p.title} className="mt-10">
              <h2 className="text-xl font-medium">{p.title}</h2>
              {p.says.map((s) => (
                <p key={s} className="mt-3 text-muted-foreground">
                  {s}
                </p>
              ))}
            </section>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
