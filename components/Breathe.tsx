"use client";

import { useEffect, useState } from "react";
import { Cut } from "./Photo";

const IN = 4, OUT = 6, ROUNDS = 5;

/** One quiet minute: the lamp brightens as you breathe in and dims as you breathe out. */
export function Breathe() {
  const [t, setT] = useState<number | null>(null);
  const done = t !== null && t >= (IN + OUT) * ROUNDS;
  const running = t !== null && !done;

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => setT((n) => (n === null ? n : n + 1)), 1000);
    return () => clearInterval(timer);
  }, [running]);

  const at = (t ?? 0) % (IN + OUT);
  const inhale = at < IN;
  const round = Math.floor((t ?? 0) / (IN + OUT));
  const mode = running ? (inhale ? "in" : "out") : done ? "done" : "rest";

  return (
    <section className={`breathe ${mode}`} style={{ "--in-s": `${IN}s`, "--out-s": `${OUT}s` } as React.CSSProperties}>
      <div className="light life" aria-hidden="true"><i /><i /><i /><div className="breath-lamp"><Cut name="lamp" sizes="240px" /></div></div>
      <div className="wrap">
        <h2 key={mode} aria-live="polite">{running ? (inhale ? "Breathe in" : "And slowly out") : done ? "That's a minute, just for you" : "Take a minute with the lamp"}</h2>
        {running ? (
          <p className="rounds" role="img" aria-label={`Breath ${round + 1} of ${ROUNDS}`}>{Array.from({ length: ROUNDS }, (_, i) => <i key={i} className={i < round ? "on" : i === round ? "now" : ""} />)}</p>
        ) : (
          <p className="lead">{done ? "Come back to it whenever you like. When you want company, we're here." : "It brightens as you breathe in and dims as you breathe out. Five slow breaths."}</p>
        )}
        <div className="row">
          <button className={running ? "btn line" : "btn white"} onClick={() => setT(running ? null : 0)}>{running ? "Stop" : done ? "Go again" : "Breathe with the lamp"}</button>
          {!running && <p className="note">A small pause, not treatment. Stop if it feels uncomfortable.</p>}
        </div>
      </div>
    </section>
  );
}
