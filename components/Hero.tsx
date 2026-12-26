"use client";

import { useRef, useState } from "react";
import { PauseMotion } from "./Motion";
import { Cut } from "./Photo";

/** Lettering, lamp and sofa on separate layers. They slide apart as the pointer moves and the page scrolls. */
export function Hero() {
  const [place, setPlace] = useState<"room" | "home">("room");
  const [lamp, setLamp] = useState(true);
  const box = useRef<HTMLElement>(null);
  const here = place === "room";

  function follow(e: React.PointerEvent) {
    const el = box.current;
    if (!el || e.pointerType === "touch") return;
    el.style.setProperty("--px", String(e.clientX / innerWidth - 0.5));
    el.style.setProperty("--py", String(e.clientY / innerHeight - 0.5));
  }

  const lead = !here
    ? "The same therapy by secure video, from your own sofa, anywhere in New Jersey."
    : lamp
      ? "Counseling and therapy in New Jersey, in a room where nothing is rushed."
      : "Some days start in the dark. That's a fine place to start.";

  return (
    <section ref={box} className={`hero ${here ? "at-room" : "at-home"} ${lamp ? "" : "dark"}`} onPointerMove={follow}>
      <div className="wall life" aria-hidden="true"><i /></div>
      <h1>
        <span className="mask"><span key={place}>{here ? "Come in." : "Stay in."}</span></span>{" "}
        <span className="mask"><span>Sit&nbsp;down.</span></span>
      </h1>
      <div className="scene couch">
        <button className="lamp" aria-pressed={lamp} onClick={() => setLamp(!lamp)} tabIndex={here ? 0 : -1}>
          <Cut name="lamp" first sizes="220px" /><span>{lamp ? "Turn the lamp off" : "Turn the lamp on"}</span>
        </button>
        <div className="sofa"><Cut name="couple" first sizes="(max-width: 899px) 130vw, 70vw" alt={here ? "A couple talking on a cream sofa" : ""} /></div>
      </div>
      <div className="scene nook"><Cut name="home-front" sizes="100vw" alt={here ? "" : "Someone on their own sofa under a blanket, with a laptop, a mug and a sleeping cat"} /></div>
      <p className="lead" aria-live="polite"><span key={lead}>{lead}</span></p>
      <div className="hero-foot">
        <fieldset className="places">
          <legend className="sr">Where would you like to meet?</legend>
          <label><input type="radio" name="place" checked={here} onChange={() => setPlace("room")} /><span>In our room</span></label>
          <label><input type="radio" name="place" checked={!here} onChange={() => setPlace("home")} /><span>From your sofa</span></label>
        </fieldset>
        <PauseMotion />
      </div>
    </section>
  );
}
