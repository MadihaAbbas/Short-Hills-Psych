"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { concernBySlug } from "@/lib/concerns";
import { AskButton } from "./Assistant";

export type Match = { slug: string; why: string };

/** Sends someone's words to the matcher. Returns "crisis" when they need a person instead. */
export async function findMatches(text: string): Promise<{ matches: Match[]; ai: boolean } | "crisis"> {
  const res = await fetch("/api/match", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text }) });
  if (!res.ok) throw new Error("match failed");
  const data = await res.json();
  return data.crisis ? "crisis" : { matches: data.matches, ai: data.source === "ai" };
}

export function Found({ matches, ai, onClear }: { matches: Match[]; ai: boolean; onClear: () => void }) {
  const head = useRef<HTMLHeadingElement>(null);
  useEffect(() => head.current?.focus(), [matches]);
  return (
    <div className="found">
      <div className="wrap">
        <h2 ref={head} tabIndex={-1}>{matches.length === 1 ? "Here's a place to begin" : `Here are ${matches.length} places to begin`}</h2>
        <div className="found-list">
          {matches.map((m, i) => {
            const c = concernBySlug(m.slug)!;
            return (
              <article key={m.slug} style={{ "--n": i } as React.CSSProperties}>
                <h3>{c.name}</h3>
                <p>{m.why}</p>
                <Link className="btn white" href={`/concerns/${c.slug}`}>Read more<span className="sr"> about {c.name}</span></Link>
              </article>
            );
          })}
        </div>
        <div className="row">
          <AskButton className="btn line" question={`How can your practice help with ${concernBySlug(matches[0].slug)!.name.toLowerCase()}?`}>Talk it over with our AI</AskButton>
          <button className="link" onClick={onClear}>Clear</button>
          <p className="note">{ai ? "Written by AI from your words. " : ""}A pointer, not a diagnosis.</p>
        </div>
      </div>
    </div>
  );
}
