"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Cut, Photo } from "./Photo";

const half = "(max-width: 899px) 90vw, 45vw";
const kinds = [
  { title: "Individual therapy", tone: "sage", text: "The quiet end of the sofa. For adults working through anxiety, low mood, stress, life changes or relationships.", picture: <div className="arch"><Photo shot="light" at="90% 50%" sizes={half} /></div> },
  { title: "Children and teens", tone: "mist", text: "Sometimes the rug is the best seat. Sessions fit their age, with parents and caregivers involved.", picture: <div className="round"><Photo shot="room" at="52% 100%" zoom={1.35} sizes="80vw" /></div> },
  { title: "Couples therapy", tone: "moss", text: "Room for both of you. Work on how you talk and listen, whether it's one argument on repeat or a decision you share.", picture: <div className="big-cut"><Cut name="couple" sizes="80vw" /></div> },
  { title: "Therapy by video", tone: "blue", text: "Your blanket, your mug, your cat if you have one. You need to be in New Jersey at the time of the session.", picture: <div className="big-cut nook-cut"><Cut name="home-front" sizes="80vw" /></div> },
];

/** Four panels. On a wide screen scrolling down moves them sideways; on a phone you swipe. */
export function Kinds() {
  const [on, setOn] = useState(0);
  const box = useRef<HTMLElement>(null);
  const panels = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const seen = new IntersectionObserver(
      (all) => all.forEach((e) => e.isIntersecting && setOn(panels.current.indexOf(e.target as HTMLElement))),
      { rootMargin: "0px -49% 0px -49%" },
    );
    panels.current.forEach((p) => p && seen.observe(p));
    return () => seen.disconnect();
  }, []);

  // Keeps the current name in view in the row above the panels, without moving the page.
  useEffect(() => {
    const row = box.current?.querySelector<HTMLElement>(".rail");
    const name = row?.children[on] as HTMLElement | undefined;
    if (row && name) row.scrollTo({ left: name.offsetLeft - (row.clientWidth - name.offsetWidth) / 2, behavior: "smooth" });
  }, [on]);

  function go(i: number) {
    const el = box.current, panel = panels.current[i];
    if (!el || !panel) return;
    const pinned = getComputedStyle(panel.parentElement!).animationName !== "none";
    if (pinned) scrollTo({ top: el.getBoundingClientRect().top + scrollY + ((el.offsetHeight - innerHeight) * i) / (kinds.length - 1) });
    else panel.scrollIntoView({ inline: "center", block: "nearest" });
  }

  return (
    <section ref={box} className="kinds" aria-label="Kinds of therapy">
      <div className="kinds-view">
        <div className="kinds-top">
          <h2>Pull up a seat</h2>
          <nav className="rail" aria-label="Kinds of therapy">
            {kinds.map((k, i) => <button key={k.title} aria-current={i === on ? "step" : undefined} onClick={() => go(i)}>{k.title}</button>)}
          </nav>
        </div>
        <div className="scroller">
          <div className="track">
            {kinds.map((k, i) => (
              <article key={k.title} ref={(el) => { panels.current[i] = el; }} className={`${k.tone} ${i === on ? "now" : ""}`} onFocus={(e) => e.target.matches(":focus-visible") && go(i)}>
                <div className="panel-text">
                  <h3>{k.title}</h3>
                  <p>{k.text}</p>
                  <Link className="btn" href="/care">{i === 3 ? "How sessions work" : "What it involves"}</Link>
                </div>
                <div className="panel-photo" aria-hidden="true">{k.picture}</div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
