"use client";

import { useEffect, useRef, useState } from "react";
import { isRisky } from "@/lib/safety";
import { useAssistant } from "./Assistant";
import { findMatches, Found, type Match } from "./Found";

const tries = ["I can't switch off at night", "We keep having the same fight", "My son dreads school"];
const REST = "Say it in your own words";

/** Types example sentences into the empty box, and stops for good once someone starts using it. */
function useTyping(box: React.RefObject<HTMLInputElement | null>) {
  useEffect(() => {
    const el = box.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lines = [REST, ...tries, REST];
    let line = 0, n = REST.length, timer = 0;
    const stop = () => { clearTimeout(timer); el.placeholder = REST; };
    const back = () => {
      n -= 1;
      if (n > 0) { el.placeholder = lines[line].slice(0, n); timer = window.setTimeout(back, 18); return; }
      line += 1;
      timer = window.setTimeout(on, 200);
    };
    const on = () => {
      if (document.documentElement.hasAttribute("data-still")) return stop();
      n += 1;
      el.placeholder = lines[line].slice(0, n);
      if (n < lines[line].length) timer = window.setTimeout(on, 46);
      else if (line < lines.length - 1) timer = window.setTimeout(back, 1900);
    };
    timer = window.setTimeout(back, 2600);
    el.addEventListener("focus", stop, { once: true });
    return () => { stop(); el.removeEventListener("focus", stop); };
  }, [box]);
}

export function Finder() {
  const { showCrisis } = useAssistant();
  const [text, setText] = useState("");
  const [found, setFound] = useState<{ matches: Match[]; ai: boolean } | null>(null);
  const [state, setState] = useState<"idle" | "busy" | "short" | "none" | "error">("idle");
  const box = useRef<HTMLInputElement>(null);
  useTyping(box);

  async function find(words: string) {
    if (state === "busy") return;
    const t = words.trim();
    if (t.length < 3) {
      setState("short");
      box.current?.focus();
      return;
    }
    if (isRisky(t)) return showCrisis();
    setState("busy");
    try {
      const result = await findMatches(t);
      if (result === "crisis") {
        setState("idle");
        return showCrisis();
      }
      setFound(result.matches.length ? result : null);
      setState(result.matches.length ? "idle" : "none");
    } catch {
      setState("error");
    }
  }

  const message = {
    idle: "Our AI reads it and points you to a place to begin. Please leave out names and private details.",
    busy: "Reading what you wrote…",
    short: "Write a few words first, such as “I can't switch off at night”.",
    none: "Nothing matched closely, and that's fine. Browse the topics, or ask the assistant.",
    error: "That didn't go through. Your words are still here, so please try again.",
  }[state];

  return (
    <section className={`finder ${state === "busy" ? "reading" : ""}`} aria-label="Find a place to begin">
      <form className="wrap" onSubmit={(e) => { e.preventDefault(); void find(text); }}>
        <label htmlFor="own-words">What&apos;s been going on?</label>
        <div className="say">
          <input ref={box} id="own-words" enterKeyHint="search" maxLength={500} autoComplete="off" value={text} onChange={(e) => { setText(e.target.value); if (state === "short") setState("idle"); }} placeholder={REST} aria-describedby="finder-msg" aria-invalid={state === "short"} />
          <button className="btn" aria-disabled={state === "busy"}><span className="go-word">{state === "busy" ? "Reading…" : "Find what fits"}</span><i className="go-arrow" aria-hidden="true" /></button>
        </div>
        <div className="say-foot">
          <p id="finder-msg" className={`note ${state === "short" || state === "error" ? "bad" : ""}`} aria-live="polite">{message}</p>
          <p className="tries">{tries.map((t) => <button type="button" key={t} onClick={() => { setText(t); void find(t); }}>{t}</button>)}</p>
        </div>
      </form>
      {found && <Found {...found} onClear={() => { setFound(null); setText(""); box.current?.focus(); }} />}
    </section>
  );
}
