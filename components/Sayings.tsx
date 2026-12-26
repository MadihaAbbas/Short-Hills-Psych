"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { concerns } from "@/lib/concerns";
import { findMatches, Found, type Match } from "./Found";

/** Tap every line that sounds like you, and the AI looks at them together. */
export function Sayings() {
  const [picked, setPicked] = useState<string[]>([]);
  const [found, setFound] = useState<{ matches: Match[]; ai: boolean } | null>(null);
  const [state, setState] = useState<"idle" | "busy" | "error">("idle");
  const list = useRef<HTMLUListElement>(null);

  function toggle(slug: string) {
    setFound(null);
    setState("idle");
    setPicked((p) => (p.includes(slug) ? p.filter((s) => s !== slug) : [...p, slug]));
  }

  async function look() {
    if (state === "busy") return;
    const chosen = concerns.filter((c) => picked.includes(c.slug));
    setState("busy");
    try {
      const result = await findMatches(chosen.map((c) => c.sounds[0]).join(" ").slice(0, 500));
      if (result === "crisis") return setState("error");
      // Whatever the matcher says, every topic someone picked themselves stays in reach.
      const matches = result.ai && result.matches.length ? result.matches : chosen.slice(0, 3).map((c) => ({ slug: c.slug, why: c.short }));
      setFound({ matches, ai: result.ai });
      setState("idle");
    } catch {
      setState("error");
    }
  }

  return (
    <section className="sayings">
      <div className="wrap">
        <div className="sayings-top">
          <h2 data-r="up">Does any of this sound like you?</h2>
          <p className="lead" data-r="up">Tap every line that fits. Our AI looks at them together and suggests where to begin.</p>
        </div>
        <ul ref={list}>
          {concerns.map((c, i) => (
            <li key={c.slug} data-r={i % 2 ? "right" : "left"}>
              <button aria-pressed={picked.includes(c.slug)} onClick={() => toggle(c.slug)}><i className="tick" aria-hidden="true" /><span className="saying">{c.sounds[0]}</span></button>
              <Link className="topic" href={`/concerns/${c.slug}`}>{c.name}</Link>
            </li>
          ))}
        </ul>
        <p className="note">Examples of how people often put it, not quotes from clients.</p>
        <div className={`gather ${picked.length && !found ? "up" : ""}`}>
          <p aria-live="polite">{state === "error" ? "That didn't go through. Your picks are still here." : picked.length === 1 ? "1 picked" : `${picked.length} picked`}</p>
          <button className="btn white" aria-disabled={state === "busy"} tabIndex={picked.length ? 0 : -1} onClick={look}>{state === "busy" ? "Reading…" : state === "error" ? "Try again" : "See where to begin"}</button>
        </div>
      </div>
      {found && <Found {...found} onClear={() => { setFound(null); setPicked([]); list.current?.querySelector("button")?.focus(); }} />}
    </section>
  );
}
