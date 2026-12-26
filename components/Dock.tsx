"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/lib/site";
import { useAssistant } from "./Assistant";
import { PauseMotion } from "./Motion";
import { useSheet } from "./useSheet";

const tones = ["moss", "sage", "mist", "blue", "cream"];

/** Phones and small tablets: the main actions sit where a thumb can reach them, and the menu rises from there. */
export function Dock() {
  const path = usePathname();
  const { ask } = useAssistant();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const close = () => { setOpen(false); button.current?.focus({ preventScroll: true }); };
  const { sheet, grip } = useSheet<HTMLDivElement>(close);

  useEffect(() => {
    if (!open) return;
    const el = sheet.current;
    el?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); button.current?.focus({ preventScroll: true }); }
      if (e.key !== "Tab" || !el) return;
      const stops = el.querySelectorAll<HTMLElement>("a, button");
      const edge = e.shiftKey ? stops[0] : stops[stops.length - 1];
      if (document.activeElement === edge || (e.shiftKey && document.activeElement === el)) {
        e.preventDefault();
        (e.shiftKey ? stops[stops.length - 1] : stops[0]).focus();
      }
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open, sheet]);

  const here = (href: string) => (path === href || path.startsWith(`${href}/`) ? "page" as const : undefined);
  return (
    <>
      <div className="dock" role="group" aria-label="Quick actions">
        <button ref={button} aria-expanded={open} aria-haspopup="dialog" onClick={() => setOpen(true)}><i className="bars" aria-hidden="true" />Menu</button>
        <button id="dock-ask" onClick={() => ask()}>Ask AI</button>
        <Link href="/request" aria-current={here("/request")}>Request a visit</Link>
      </div>
      {open && (
        <div className="veil" onClick={(e) => e.target === e.currentTarget && close()}>
          <div ref={sheet} className="sheet" role="dialog" aria-modal="true" aria-label="Menu" tabIndex={-1}>
            <div className="grip" {...grip}><button onClick={close}>Close</button></div>
            <nav aria-label="Pages">
              <Link className="home" href="/" aria-current={path === "/" ? "page" : undefined} onClick={() => setOpen(false)}>Home</Link>
              {nav.map((n, i) => <Link key={n.href} className={tones[i]} href={n.href} aria-current={here(n.href)} onClick={() => setOpen(false)}>{n.label}</Link>)}
            </nav>
            <p className="note">In danger, or thinking about ending your life? Call <a href="tel:911">911</a>, or <a href="tel:988">call</a> or <a href="sms:988">text 988</a>.</p>
            <PauseMotion />
          </div>
        </div>
      )}
    </>
  );
}
