"use client";

import { useEffect, useRef, useState } from "react";
import { isRisky } from "@/lib/safety";
import { useAssistant } from "./Assistant";

const types = ["Not sure yet", "Individual therapy", "Child or teen therapy", "Couples therapy"];

const checkName = (v: string) => (v.trim() ? "" : "Add your first name so we know who to ask for.");
const checkContact = (v: string) => {
  const t = v.trim();
  if (!t) return "Add a phone number or email so we can reach you.";
  if (t.includes("@")) return /^\S+@\S+\.\S{2,}$/.test(t) ? "" : "That email looks incomplete. It should look like name@example.com.";
  return t.replace(/\D/g, "").length >= 10 ? "" : "A US phone number has 10 digits, such as 973 555 0100.";
};

export function RequestForm({ connected, aiReady }: { connected: boolean; aiReady: boolean }) {
  const { showCrisis } = useAssistant();
  const [f, setF] = useState({ name: "", contact: "", type: types[0], note: "" });
  const [err, setErr] = useState({ name: "", contact: "" });
  const [before, setBefore] = useState<string | null>(null);
  const [hint, setHint] = useState("");
  const [writing, setWriting] = useState(false);
  const [state, setState] = useState<"edit" | "sending" | "sent" | "failed" | "prepared">("edit");
  const [copied, setCopied] = useState("Copy request");
  const nameRef = useRef<HTMLInputElement>(null);
  const contactRef = useRef<HTMLInputElement>(null);
  const noteRef = useRef<HTMLTextAreaElement>(null);
  const doneRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    let type: string | null = null;
    try {
      type = sessionStorage.getItem("visit-type");
      sessionStorage.removeItem("visit-type");
    } catch { /* storage can be switched off */ }
    // Carried over from the "Where to start" card, which only exists in the browser.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (type && types.includes(type)) setF((x) => ({ ...x, type }));
  }, []);

  useEffect(() => {
    if (state === "sent" || state === "prepared") doneRef.current?.focus();
  }, [state]);

  const set = (key: keyof typeof f, value: string) => {
    setF((x) => ({ ...x, [key]: value }));
    if (key === "name" || key === "contact") setErr((x) => ({ ...x, [key]: "" }));
    if (state === "failed") setState("edit");
  };

  async function wordIt() {
    const note = f.note.trim();
    if (writing) return;
    if (!note) {
      setHint("Write a few rough words first, and the AI will tidy them up.");
      noteRef.current?.focus();
      return;
    }
    if (isRisky(note)) return showCrisis();
    setWriting(true);
    setHint("Working on it…");
    try {
      const res = await fetch("/api/note", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ note }) });
      const data = await res.json();
      if (data.crisis) {
        setHint("");
        showCrisis();
      } else if (data.note) {
        setF((x) => {
          if (x.note.trim() !== note) return x;
          return { ...x, note: data.note };
        });
        setBefore(note);
        setHint("Updated. Please read it over and change anything that isn't right.");
      } else setHint("The AI helper isn't available right now. Your note is fine as it is.");
    } catch {
      setHint("The AI helper isn't available right now. Your note is fine as it is.");
    }
    setWriting(false);
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (state === "sending") return;
    const next = { name: checkName(f.name), contact: checkContact(f.contact) };
    setErr(next);
    if (next.name) return nameRef.current?.focus();
    if (next.contact) return contactRef.current?.focus();
    if (isRisky(f.note)) showCrisis();
    if (!connected) return setState("prepared");
    setState("sending");
    try {
      const res = await fetch("/api/request", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
      setState(res.ok ? "sent" : "failed");
    } catch {
      setState("failed");
    }
  }

  const summary = `Short Hills Psych visit request\nName: ${f.name.trim()}\nContact: ${f.contact.trim()}\nBegin with: ${f.type}${f.note.trim() ? `\nNote: ${f.note.trim()}` : ""}`;

  if (state === "sent")
    return (
      <div className="form done">
        <h2 ref={doneRef} tabIndex={-1}>Your request is on its way</h2>
        <p>The practice will use {f.contact.trim()} to get back to you. If things become urgent before then, call or text 988, or call 911.</p>
      </div>
    );

  if (state === "prepared")
    return (
      <div className="form done">
        <h2 ref={doneRef} tabIndex={-1}>Your request is ready to copy</h2>
        <p className="summary">{summary}</p>
        <div className="row">
          <button className="btn" onClick={async () => { try { await navigator.clipboard.writeText(summary); setCopied("Copied"); } catch { setCopied("Select the text above to copy"); } }}>{copied}</button>
          <button className="btn line" onClick={() => { setState("edit"); setCopied("Copy request"); }}>Edit request</button>
        </div>
        <p className="note">Nothing has been sent. Online delivery isn&apos;t connected yet.</p>
      </div>
    );

  return (
    <form className="form" onSubmit={submit} noValidate>
      <div className="pairs">
      <div>
        <label htmlFor="r-name">First name</label>
        <input ref={nameRef} id="r-name" autoComplete="given-name" maxLength={60} value={f.name} onChange={(e) => set("name", e.target.value)} aria-invalid={!!err.name} aria-describedby={err.name ? "e-name" : undefined} />
        {err.name && <p id="e-name" className="field-err">{err.name}</p>}
      </div>
      <div>
        <label htmlFor="r-contact">Phone or email</label>
        <input ref={contactRef} id="r-contact" maxLength={120} value={f.contact} onChange={(e) => set("contact", e.target.value)} onBlur={(e) => e.target.value.trim() && setErr((x) => ({ ...x, contact: checkContact(e.target.value) }))} aria-invalid={!!err.contact} aria-describedby={err.contact ? "e-contact" : undefined} />
        {err.contact && <p id="e-contact" className="field-err">{err.contact}</p>}
      </div>
      </div>
      <div>
        <label htmlFor="r-type">I&apos;d like to begin with</label>
        <select id="r-type" value={f.type} onChange={(e) => set("type", e.target.value)}>{types.map((t) => <option key={t}>{t}</option>)}</select>
      </div>
      <div>
        <label htmlFor="r-note">A short note (optional)</label>
        <textarea ref={noteRef} id="r-note" rows={4} maxLength={600} value={f.note} onChange={(e) => { set("note", e.target.value); setBefore(null); setHint(""); }} aria-describedby="r-hint" />
        {aiReady && (
          <div className="row tight">
            <button type="button" className="link" onClick={wordIt} aria-disabled={writing}>Help me word this with AI</button>
            {before !== null && <button type="button" className="link" onClick={() => { setF((x) => ({ ...x, note: before })); setBefore(null); setHint("Your own words are back."); }}>Undo</button>}
          </div>
        )}
        <p id="r-hint" className="note" aria-live="polite">{hint || (aiReady ? "The AI sees only this note, never your name or contact details." : "A sentence is enough.")}</p>
      </div>
      {state === "failed" && <p className="field-err" role="alert">Your request didn&apos;t go through. Everything you typed is still here, so please try again.</p>}
      <button className="btn" aria-disabled={state === "sending"}>{state === "sending" ? "Sending…" : state === "failed" ? "Try again" : connected ? "Send my request" : "Prepare my request"}</button>
    </form>
  );
}
