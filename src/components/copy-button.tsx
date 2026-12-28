"use client";

import { Check, Copy, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Props = { value: string; /** what it copies, for a screen reader */ of: string; /** what it says at rest */ label?: string; variant?: "default" | "secondary"; size?: "sm" | "default" | "lg"; className?: string };

/** Copies something, and says so where the word was. Every word is laid out, so the button keeps its width. */
export function CopyButton({ value, of, label = "Copy", variant = "default", size = "default", className }: Props) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    const next = await navigator.clipboard.writeText(value).then(
      () => "copied" as const,
      () => "failed" as const,
    );
    setState(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState("idle"), 1800);
  };

  const faces = [
    { at: "idle", word: label, icon: Copy },
    { at: "copied", word: "Copied", icon: Check },
    { at: "failed", word: "Failed", icon: X },
  ] as const;
  return (
    <>
      <Button variant={variant} size={size} aria-label={`Copy ${of}`} onClick={copy} className={cn("pointer-coarse:h-11", className)}>
        <span aria-hidden className="grid">
          {faces.map(({ at, word, icon: Icon }) => (
            <span key={at} className={cn("flex items-center gap-1.5 transition-opacity duration-(--motion-press) [grid-area:1/1]", state !== at && "opacity-0")}>
              <Icon /> {word}
            </span>
          ))}
        </span>
      </Button>
      <span role="status" className="sr-only">
        {state === "copied" ? "Copied" : state === "failed" ? "It could not be copied. Select the text instead." : ""}
      </span>
    </>
  );
}
