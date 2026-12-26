"use client";

import { useRef } from "react";

/** Lets someone pull a bottom sheet down to close it. Spread `grip` on the bar they pull, and put `sheet` on the sheet. */
export function useSheet<T extends HTMLElement>(close: () => void) {
  const sheet = useRef<T>(null);
  const from = useRef<{ y: number; t: number } | null>(null);
  const small = () => matchMedia("(max-width: 899px)").matches;

  function end(e: React.PointerEvent) {
    const el = sheet.current, start = from.current;
    from.current = null;
    if (!el || !start) return;
    const y = e.clientY - start.y;
    const quick = y > 30 && y / (e.timeStamp - start.t) > 0.5;
    el.style.transition = "";
    el.style.transform = "";
    if (e.type === "pointerup" && (y > 110 || quick)) close();
  }

  const grip = {
    onPointerDown: (e: React.PointerEvent) => { if (small()) from.current = { y: e.clientY, t: e.timeStamp }; },
    onPointerMove: (e: React.PointerEvent) => {
      const el = sheet.current;
      if (!el || !from.current) return;
      const y = e.clientY - from.current.y;
      if (y < 6) return;
      // Captured only once it is clearly a pull, so a tap on Close is still a tap.
      e.currentTarget.setPointerCapture(e.pointerId);
      el.style.transition = "none";
      el.style.transform = `translateY(${y}px)`;
    },
    onPointerUp: end,
    onPointerCancel: end,
  };
  return { sheet, grip };
}
