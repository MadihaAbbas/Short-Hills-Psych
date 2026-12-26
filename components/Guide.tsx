"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { guideOptions, type Plan } from "@/lib/replies";

const steps = [
  { key: "who", q: "Who is this for?", options: guideOptions.who },
  { key: "hard", q: "What's been hardest lately?", options: guideOptions.hard },
  { key: "hope", q: "What are you hoping for?", options: guideOptions.hope },
] as const;

export function Guide() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [plan, setPlan] = useState<Plan | null>(null);
  const [ai, setAi] = useState(false);
  const [failed, setFailed] = useState(false);
  const [copied, setCopied] = useState("");
  const head = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  useEffect(() => {
    if (moved.current) head.current?.focus();
  }, [step, plan, failed]);

  async function load(a: string[]) {
    setFailed(false);
    try {
      const res = await fetch("/api/plan", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ who: a[0], hard: a[1], hope: a[2] }) });
      if (!res.ok) throw new Error();
      const data = await res.json();
      setPlan(data.plan);
      setAi(data.source === "ai");
    } catch {
      setFailed(true);
    }
  }

  function choose(value: string) {
    moved.current = true;
    const next = [...answers.slice(0, step), value];
    setAnswers(next);
    setStep(step + 1);
    if (next.length === 3) void load(next);
  }

  function back(to: number) {
    moved.current = true;
    setPlan(null);
    setFailed(false);
    setCopied("");
    setStep(to);
  }

  const asText = plan && `A first step: ${plan.session}\n${plan.why}\n\nWorth asking at your first visit:\n${plan.ask.map((q) => `- ${q}`).join("\n")}\n\nTo bring: ${plan.bring}`;

  return (
    <div className="guide">
      <div className="guide-bar" role="img" aria-label={step < 3 ? `Question ${step + 1} of 3` : "All three questions answered"}>
        {steps.map((s, i) => <span key={s.key} className={i < step ? "on" : i === step ? "now" : ""} />)}
      </div>

      {step < 3 && (
        <>
          <h2 ref={head} tabIndex={-1}>{steps[step].q}</h2>
          <div className="choices">
            {steps[step].options.map((o) => <button key={o} onClick={() => choose(o)} className={answers[step] === o ? "was" : ""}>{o}</button>)}
          </div>
          {step > 0 && <button className="link" onClick={() => back(step - 1)}>Go back</button>}
        </>
      )}

      {step === 3 && !plan && !failed && <h2 ref={head} tabIndex={-1} className="thinking">Putting your card together…</h2>}

      {failed && (
        <div role="alert">
          <h2 ref={head} tabIndex={-1}>Your card didn&apos;t come through</h2>
          <p>Your answers are saved here. It&apos;s usually a brief connection problem.</p>
          <button className="btn" onClick={() => load(answers)}>Try again</button>
        </div>
      )}

      {plan && (
        <div className="card-out">
          <p className="note">For your first visit</p>
          <h2 ref={head} tabIndex={-1}>{plan.session}</h2>
          <p>{plan.why}</p>
          <h3>Worth asking</h3>
          <ul>{plan.ask.map((q) => <li key={q}>{q}</li>)}</ul>
          <h3>To bring</h3>
          <p>{plan.bring}</p>
          <div className="row noprint">
            <button className="btn" onClick={() => { try { sessionStorage.setItem("visit-type", plan.session); } catch { /* storage can be switched off; the form just starts empty */ } router.push("/request"); }}>Request this visit</button>
            <button className="btn line" onClick={async () => { try { await navigator.clipboard.writeText(asText!); setCopied("Copied"); } catch { setCopied("Copy didn't work here. Print the card instead."); } }}>Copy card</button>
            <button className="btn line" onClick={() => print()}>Print card</button>
          </div>
          <p className="note" aria-live="polite">{copied || (ai ? "Suggested by AI. General guidance, not a diagnosis or treatment advice." : "General guidance, not a diagnosis or treatment advice.")}</p>
          <button className="link noprint" onClick={() => back(0)}>Start over</button>
        </div>
      )}
    </div>
  );
}
