"use client";

import { useEffect, useRef, useState } from "react";
import { Cut } from "./Photo";

/** The room in the dark, with the words on the wall behind the sofa. The lamp comes on once the section is properly in view. */
export function LampOn({ title, children }: { title: string; children: React.ReactNode }) {
  const box = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const seen = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.55 });
    if (box.current) seen.observe(box.current);
    return () => seen.disconnect();
  }, []);
  return (
    <section ref={box} className={`closing ${on ? "on" : ""}`}>
      <h2>{title}</h2>
      <div className="front" aria-hidden="true"><Cut name="room-front" /></div>
      {children}
    </section>
  );
}
