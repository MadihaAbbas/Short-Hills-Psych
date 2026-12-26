"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { concerns } from "@/lib/concerns";
import { findMatches, Found, type Match } from "./Found";

const tones = ["sage", "blue", "cream", "moss"];

/** One line at a time: swipe or tap to say whether it sounds like you, then the AI looks at your picks together. */
export function Deck() {
  const [at, setAt] = useState(0);
  const [picked, setPicked] = useState<string[]>([]);
  const [gone, setGone] = useState<{ i: number; yes: boolean } | null>(null);
  const [found, setFound] = useState<{ matches: Match[]; ai: boolean } | null>(null);
  const [state, setState] = useState<"idle" | "busy" | "error">("idle");
  const card = useRef<HTMLDivElement>(null);
  const from = useRef<number | null>(null);
  const over = at >= concerns.length;

  function say(yes: boolean) {
    if (over) return;
    setFound(null);
    setState("idle");
    setGone({ i: at, yes });
    if (yes) setPicked((p) => [...p, concerns[at].slug]);
    setAt(at + 1);
  }

  function back() {
    if (!at) return;
    setGone(null);
    setFound(null);
    setPicked((p) => p.filter((s) => s !== concerns[at - 1].slug));
    setAt(at - 1);
  }

  function restart() {
    setAt(0);
    setGone(null);
    setFound(null);
    setPicked([]);
    setState("idle");
  }

  function drag(e: React.PointerEvent) {
    if (from.current === null || !card.current) return;
    const x = e.clientX - from.current;
    card.current.style.transform = `translateX(${x}px) rotate(${x / 26}deg)`;
    card.current.style.setProperty("--lean", String(Math.max(-1, Math.min(1, x / 90))));
  }

  function drop(e: React.PointerEvent) {
    if (from.current === null || !card.current) return;
    const x = e.clientX - from.current;
    from.current = null;
    card.current.style.transform = "";
    card.current.style.removeProperty("--lean");
    if (e.type === "pointerup" && Math.abs(x) > 90) say(x > 0);
  }

  async function look() {
    if (state === "busy") return;
    const chosen = concerns.filter((c) => picked.includes(c.slug));
    setState("busy");
    try {
      const result = await findMatches(chosen.map((c) => c.sounds[0]).join(" ").slice(0, 500));
      if (result === "crisis") return setState("error");
      // Without the AI, the topics someone picked themselves are the best answer.
      const matches = result.ai && result.matches.length ? result.matches : chosen.slice(0, 3).map((c) => ({ slug: c.slug, why: c.short }));
      setFound({ matches, ai: result.ai });
      setState("idle");
    } catch {
      setState("error");
    }
  }

  const status = state === "error" ? "That didn't go through. Your picks are still here." : picked.length ? `${picked.length} picked` : "Nothing picked yet";

  return (
    <section className="deck">
      <div className="wrap deck-grid">
        <div className="deck-text">
          <h2 data-r="up">Does this sound like you?</h2>
          <p className="lead" data-r="up">Go through a few lines. Our AI looks at the ones you keep and suggests where to begin.</p>
          <div className="kept">
            <p aria-live="polite">{status}</p>
            {picked.length > 0 && <ul>{picked.map((s) => <li key={s}><Link href={`/concerns/${s}`}>{concerns.find((c) => c.slug === s)!.name}</Link></li>)}</ul>}
            {picked.length > 0 && <button className="btn" aria-disabled={state === "busy"} onClick={look}>{state === "busy" ? "Reading…" : state === "error" ? "Try again" : "See where to begin"}</button>}
          </div>
        </div>
        <div className="deck-play">
          <div className="pile">
            <div className="line-card end"><p>{picked.length ? "That's all of them. See what our AI makes of the ones you kept." : "None of these? That's fine. Tell our AI in your own words instead."}</p></div>
            {concerns.map((c, i) => {
              const place = i - at;
              if (place > 2 || (place < 0 && gone?.i !== i)) return null;
              return (
                <div
                  key={c.slug}
                  ref={place === 0 ? card : undefined}
                  className={`line-card ${tones[i % 4]} ${place < 0 ? (gone!.yes ? "yes" : "no") : `p${place}`}`}
                  style={{ zIndex: 20 - i }}
                  aria-hidden={place !== 0 || undefined}
                  onPointerDown={place === 0 ? (e) => { from.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId); } : undefined}
                  onPointerMove={place === 0 ? drag : undefined}
                  onPointerUp={place === 0 ? drop : undefined}
                  onPointerCancel={place === 0 ? drop : undefined}
                >
                  <p>{c.sounds[0]}</p>
                  {place === 0 && <><b className="stamp keep" aria-hidden="true">Sounds like me</b><b className="stamp skip-it" aria-hidden="true">Not really</b></>}
                </div>
              );
            })}
          </div>
          <p className="sr" aria-live="polite">{over ? "That was the last line." : concerns[at].sounds[0]}</p>
          <div className="deck-buttons">
            {over ? <button className="btn" onClick={restart}>Start again</button> : <><button className="btn line" onClick={() => say(false)}>Not really</button><button className="btn" onClick={() => say(true)}>Sounds like me</button></>}
            <button className="quiet" onClick={back} disabled={!at}>Go back one</button>
          </div>
          <p className="note">Examples of how people often put it, not quotes from clients.</p>
        </div>
      </div>
      {found && <Found {...found} onClear={restart} />}
    </section>
  );
}
