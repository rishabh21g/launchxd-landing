import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import { Cue } from "@/components/cue/cue";
import { SiteHeader } from "@/components/site-header";
import type { Mood } from "@/lib/site";

/** Pages of an account are for one person: no search engine keeps them. */
export const ownPage = (title: string): Metadata => ({ title: `${title} | LaunchXd`, robots: { index: false, follow: false } });

/** One small page about one thing. What needs the person is filled in after the rest is there. */
export function Shell({ mood, children }: { mood: Mood; children: ReactNode }) {
  return (
    <>
      <SiteHeader mood={mood} />
      <main className="gutter flex min-h-dvh flex-col items-center pt-32 pb-24 sm:pt-40">
        <Cue mood={mood} className="size-20" />
        <div className="mt-6 w-full max-w-md">
          <Suspense fallback={<p className="text-center text-muted-foreground">One moment</p>}>{children}</Suspense>
        </div>
      </main>
    </>
  );
}

export const Title = ({ children }: { children: ReactNode }) => <h1 className="text-center font-heading text-3xl font-medium tracking-[-0.02em]">{children}</h1>;
export const Note = ({ children }: { children: ReactNode }) => <p className="mt-3 text-center text-muted-foreground">{children}</p>;
export const Panel = ({ children }: { children: ReactNode }) => <section className="mt-4 rounded-2xl bg-card p-5">{children}</section>;
export const Wrong = ({ children }: { children: ReactNode }) => (
  <p role="alert" className="mt-3 text-sm text-destructive empty:hidden">
    {children}
  </p>
);
