"use client";

import { useSheet } from "./useSheet";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { isRisky } from "@/lib/safety";

type Msg = { id: number; role: "user" | "assistant" | "crisis"; text: string; saved?: boolean; failed?: boolean };
type Ctx = { ask: (question?: string) => void; showCrisis: () => void };

const AssistantContext = createContext<Ctx>({ ask: () => {}, showCrisis: () => {} });
export const useAssistant = () => useContext(AssistantContext);

const HELLO: Msg = {
  id: 0,
  role: "assistant",
  text: "Hi, I'm Short Hills Psych's AI assistant. I can explain our services, what a first visit is like, or which kind of therapy might fit. What would help?",
};
const STARTERS = ["What happens at a first visit?", "What kinds of therapy?", "Is it for teens too?"];

/** Page links offered under an answer, chosen from what was asked. */
function linksFor(question: string) {
  const t = question.toLowerCase();
  const out: { href: string; label: string }[] = [];
  if (/teen|child|couple|kind|type|service/.test(t)) out.push({ href: "/care", label: "See our care" });
  if (/who|therapist|madiha|counselor/.test(t)) out.push({ href: "/team", label: "Meet Madiha" });
  if (/cost|insur|online|private|confiden|medic|long/.test(t)) out.push({ href: "/questions", label: "Read common questions" });
  if (/start|not sure|which/.test(t)) out.push({ href: "/start", label: "Find a first step" });
  out.push({ href: "/request", label: "Request a visit" });
  return out.slice(0, 2);
}

export function CrisisText() {
  return (
    <>
      <p>It sounds like this may need a person right now, not a website.</p>
      <p>If you or someone else is in immediate danger, call <a href="tel:911">911</a> or go to the nearest emergency room.</p>
      <p>You can <a href="tel:988">call 988</a> or <a href="sms:988">text 988</a>, the Suicide and Crisis Lifeline, at any time of day. If you can, stay near someone you trust while you reach out.</p>
    </>
  );
}

export function AssistantProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([HELLO]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const returnTo = useRef<Element | null>(null);
  const nextId = useRef(1);
  const busyRef = useRef(false);
  const history = useRef<{ role: "user" | "assistant"; content: string }[]>([]);
  const abort = useRef<AbortController | null>(null);

  const show = useCallback(() => {
    setOpen((was) => {
      if (!was) returnTo.current = document.activeElement;
      return true;
    });
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => {
      const el = returnTo.current;
      if (el instanceof HTMLElement && el.isConnected && el !== document.body) el.focus();
      else (document.getElementById("open-assistant") ?? document.getElementById("dock-ask"))?.focus();
    });
  }, []);

  const { sheet, grip } = useSheet<HTMLDivElement>(close);

  const add = useCallback((m: Omit<Msg, "id">) => {
    const id = nextId.current++;
    setMsgs((all) => [...all, { ...m, id }]);
    return id;
  }, []);

  const send = useCallback(
    async (raw: string) => {
      const text = raw.trim();
      if (!text || busyRef.current) return;
      add({ role: "user", text });
      if (isRisky(text)) {
        add({ role: "crisis", text: "" });
        return;
      }
      busyRef.current = true;
      setBusy(true);
      const id = add({ role: "assistant", text: "" });
      const patch = (p: Partial<Msg>) => setMsgs((all) => all.map((m) => (m.id === id ? { ...m, ...p } : m)));
      const turns = [...history.current.slice(-10), { role: "user" as const, content: text }];
      let answer = "";
      try {
        abort.current = new AbortController();
        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: turns }),
          signal: abort.current.signal,
        });
        if (res.status === 429) {
          patch({ text: "I'm getting a lot of questions right now. Please try again in a few minutes, or use Request a visit.", failed: true });
          return;
        }
        if (!res.ok || !res.body) throw new Error("chat failed");
        if (res.headers.get("content-type")?.includes("json")) {
          patch({ role: "crisis" });
          return;
        }
        const saved = res.headers.get("X-Answer") === "saved";
        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        for (;;) {
          const { value, done } = await reader.read();
          if (done) break;
          answer += decoder.decode(value, { stream: true });
          patch({ text: answer.replace(/\*\*|^#+ /gm, ""), saved });
        }
        history.current = [...turns, { role: "assistant", content: answer.slice(0, 3000) }];
      } catch {
        patch({ text: answer ? `${answer}\n\nThe connection dropped before I finished.` : "I couldn't reach the server. Check your connection and ask again.", failed: true });
      } finally {
        busyRef.current = false;
        setBusy(false);
      }
    },
    [add],
  );

  const ctx = useMemo<Ctx>(
    () => ({
      ask: (q) => {
        show();
        if (q) void send(q);
      },
      showCrisis: () => {
        show();
        add({ role: "crisis", text: "" });
      },
    }),
    [show, send, add],
  );

  useEffect(() => {
    if (!open) return;
    // On a touch screen the keyboard would cover the suggestions, so wait for a tap on the box.
    if (matchMedia("(pointer: coarse)").matches) sheet.current?.focus({ preventScroll: true });
    else input.current?.focus();
    // Keeps the box above the on-screen keyboard on iPhones, where the page itself doesn't shrink.
    const view = window.visualViewport;
    const fit = () => sheet.current?.style.setProperty("--keys", `${view ? Math.max(0, innerHeight - view.height - view.offsetTop) : 0}px`);
    fit();
    view?.addEventListener("resize", fit);
    view?.addEventListener("scroll", fit);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    addEventListener("keydown", onKey);
    return () => {
      removeEventListener("keydown", onKey);
      view?.removeEventListener("resize", fit);
      view?.removeEventListener("scroll", fit);
    };
  }, [open, close, sheet]);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [msgs, open]);

  useEffect(() => () => abort.current?.abort(), []);

  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > innerHeight * (path === "/" ? 0.8 : 0.25));
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, [path]);

  const lastUser = msgs.findLast((m) => m.role === "user")?.text;
  const last = msgs[msgs.length - 1];

  return (
    <AssistantContext.Provider value={ctx}>
      {children}
      {!open && (
        <button id="open-assistant" className={`btn launch ${!scrolled ? "away" : ""}`} onClick={() => ctx.ask()}>
          <span className="wide">Ask our AI assistant</span><span className="slim">Ask AI</span>
        </button>
      )}
      {open && (
        <div ref={sheet} className="chat" role="dialog" aria-labelledby="chat-title" tabIndex={-1}>
          <div className="chat-top" {...grip}>
            <h2 id="chat-title">Ask our AI</h2>
            <button onClick={close}>Close</button>
          </div>
          <div className="log" ref={log} role="log" aria-live="polite" aria-busy={busy}>
            {msgs.map((m) =>
              m.role === "crisis" ? (
                <div key={m.id} className="msg crisis"><CrisisText /></div>
              ) : (
                <div key={m.id} className={`msg ${m.role === "user" ? "mine" : ""}`}>
                  {m.text || <span className="dots" role="img" aria-label="Thinking"><i /><i /><i /></span>}
                  {m.saved && <small>Saved answer, not live AI.</small>}
                </div>
              ),
            )}
            {!lastUser && (
              <div className="chips">
                {STARTERS.map((s) => <button key={s} onClick={() => send(s)}>{s}</button>)}
              </div>
            )}
            {lastUser && !busy && last.role === "assistant" && (
              <div className="chips">
                {last.failed && <button onClick={() => send(lastUser)}>Ask again</button>}
                {linksFor(lastUser).map((l) => <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</Link>)}
              </div>
            )}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (busy || !draft.trim()) return input.current?.focus();
              void send(draft);
              setDraft("");
            }}
          >
            <input ref={input} aria-label="Your question" placeholder="Type a question" enterKeyHint="send" maxLength={600} autoComplete="off" value={draft} onChange={(e) => setDraft(e.target.value)} />
            <button className="btn" aria-disabled={busy}>Send</button>
          </form>
          <p className="chat-note">AI, not a clinician. Please don&apos;t share private health details. In a crisis, call or text <a href="tel:988">988</a>.</p>
        </div>
      )}
    </AssistantContext.Provider>
  );
}

export function AskButton({ question, children, className = "btn" }: { question?: string; children: React.ReactNode; className?: string }) {
  const { ask } = useAssistant();
  return <button type="button" className={className} onClick={() => ask(question)}>{children}</button>;
}
