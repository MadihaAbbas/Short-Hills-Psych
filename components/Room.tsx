"use client";

import { useEffect, useRef, useState } from "react";
import { Photo } from "./Photo";

type Spot = { name: string; x: number; y: number; say?: string; wide?: boolean };

// Positions are percentages of the photo, so a spot stays on its object at any screen size.
const spots: Spot[] = [
  { name: "The lamp", x: 70.5, y: 21 },
  { name: "The tissues", x: 62.5, y: 65, say: "Tears are fine here. So is not crying at all." },
  { name: "The notebook", x: 49.8, y: 73, say: "You don't have to prepare anything. One example from your week is plenty." },
  { name: "The blanket", x: 74, y: 57, say: "We go at your pace. You choose how much to share, and when." },
  { name: "The bookshelf", x: 87, y: 31, wide: true, say: "Madiha draws on CBT, DBT skills and attachment theory. You don't need to choose one." },
  { name: "The cushions", x: 33, y: 52, wide: true, say: "There's room for two. Couples sit down together." },
];

/** A small framed photo that opens to fill the screen, then becomes a room you can explore. */
export function Room() {
  const [lamp, setLamp] = useState(true);
  const [open, setOpen] = useState<Spot | null>(null);
  const box = useRef<HTMLElement>(null);

  // On a narrow screen the room is wider than the view, so it starts at the lamp and can be swiped.
  useEffect(() => {
    const view = box.current?.querySelector(".frame");
    if (view) view.scrollLeft = (view.scrollWidth - view.clientWidth) * 0.72;
  }, []);

  function follow(e: React.PointerEvent) {
    const stage = box.current?.querySelector(".stage")?.getBoundingClientRect();
    if (!stage) return;
    box.current!.style.setProperty("--tx", `${e.clientX - stage.left}px`);
    box.current!.style.setProperty("--ty", `${e.clientY - stage.top}px`);
  }

  /** Keyboard users land on a spot before the photo has opened, so bring it to full size for them. */
  function reveal(e: React.FocusEvent) {
    const el = box.current;
    if (!el || !e.target.matches(":focus-visible")) return;
    const top = el.getBoundingClientRect().top + scrollY + (el.offsetHeight - innerHeight) * 0.75;
    if (scrollY < top) scrollTo({ top });
  }

  function tap(s: Spot) {
    if (s.say) return setOpen(open === s ? null : s);
    setOpen(null);
    setLamp(!lamp);
  }

  const say = open?.say ?? (lamp ? "Look around and tap anything, or switch the lamp off." : "Now move around, and see what you find in the dark.");

  return (
    <section ref={box} className={`room ${lamp ? "" : "dark"}`} onPointerMove={follow} onPointerDown={follow}>
      <div className="room-view">
        <h2><span>Have a look</span> <span>around</span></h2>
        <div className="room-frame" onFocus={reveal}>
          <div className="frame">
            <div className="stage">
              <Photo shot="room-off" /><Photo shot="room" className="lit" />
              <div className="life" aria-hidden="true"><b className="glow" /><b className="steam" /><b className="steam two" />{Array.from({ length: 12 }, (_, i) => <i key={i} className="mote" style={{ "--n": i } as React.CSSProperties} />)}</div>
              <div className="spots" role="group" aria-label="Things in the room">
                {spots.map((s) => (
                  <button key={s.name} className={`spot ${s.wide ? "wide" : ""}`} style={{ left: `${s.x}%`, top: `${s.y}%` }} aria-pressed={s.say ? open === s : lamp} onClick={() => tap(s)}><span>{s.name}</span></button>
                ))}
              </div>
            </div>
          </div>
          <div className="room-say">
            <p aria-live="polite"><span key={say}>{say}</span></p>
            <button className="btn white" aria-pressed={lamp} onClick={() => { setLamp(!lamp); setOpen(null); }}>{lamp ? "Lamp off" : "Lamp on"}</button>
          </div>
        </div>
      </div>
    </section>
  );
}
