"use client";

import Link from "next/link";
import { useState } from "react";
import type { Feature } from "@/lib/features";
import { Frame } from "./frame";

/** A feature: its picture, its name and one line. The picture moves while it is pointed at. What is not out yet has no page to go to. */
export function FeatureCard({ feature: { slug, name, line }, page = true }: { feature: Feature; page?: boolean }) {
  const [on, setOn] = useState(false);
  return (
    <li className="relative" onPointerEnter={() => setOn(true)} onPointerLeave={() => setOn(false)} onFocus={() => setOn(true)} onBlur={() => setOn(false)}>
      <Frame slug={slug} playing={on} />
      <h3 className="mt-4 text-base font-medium tracking-[-0.01em]">
        {page ? (
          <Link
            href={`/features/${slug}`}
            className="outline-none after:absolute after:inset-0 after:z-10 after:rounded-xl focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-ring"
          >
            {name}
          </Link>
        ) : (
          name
        )}
      </h3>
      <p className="mt-1 text-sm leading-6 text-muted-foreground">{line}</p>
    </li>
  );
}
