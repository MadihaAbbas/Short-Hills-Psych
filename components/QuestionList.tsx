"use client";

import { useState } from "react";
import type { Faq } from "@/lib/faq";
import { useAssistant } from "./Assistant";

/** Pick a question on one side, read the answer on the other. On a phone the answer opens underneath. */
export function QuestionPlayer({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const current = items.some((f) => f.q === open) ? open : items[0]?.q;
  return (
    <ul className="player">
      {items.map((f) => (
        <li key={f.q}>
          <button aria-expanded={f.q === current} onClick={() => setOpen(f.q)}>{f.q}</button>
          {f.q === current && <div className="answer"><p>{f.a}</p>{f.pending && <p className="todo">To be completed by the practice</p>}</div>}
        </li>
      ))}
    </ul>
  );
}

export function QuestionList({ items }: { items: Faq[] }) {
  const { ask } = useAssistant();
  const [q, setQ] = useState("");
  const words = q.toLowerCase().split(/\W+/).filter((w) => w.length > 2);
  const shown = words.length ? items.filter((f) => words.some((w) => `${f.q} ${f.a}`.toLowerCase().includes(w))) : items;
  return (
    <>
      <form className="ask-bar" onSubmit={(e) => { e.preventDefault(); if (q.trim()) ask(q); else document.getElementById("faq-q")?.focus(); }}>
        <label htmlFor="faq-q">What would you like to know?</label>
        <div className="say">
          <input id="faq-q" enterKeyHint="send" value={q} maxLength={600} onChange={(e) => setQ(e.target.value)} autoComplete="off" placeholder="Can my teen come alone?" />
          <button className="btn"><span className="go-word">Ask our AI</span><i className="go-arrow" aria-hidden="true" /></button>
        </div>
        <p className="note" aria-live="polite">{words.length ? (shown.length ? `${shown.length} of ${items.length} answers below mention this.` : "None of the answers below mention this. Ask our AI, or put it in a visit request.") : "The list narrows as you type."}</p>
      </form>
      <QuestionPlayer items={shown} />
    </>
  );
}
