"use client";

import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";

/**
 * Brings in anything marked data-r="up | left | right | wipe | rise" when it is scrolled to.
 * Things are only hidden once this has started watching them, so nothing is lost without JavaScript.
 */
export function Motion() {
  const path = usePathname();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new IntersectionObserver(
      (all) => all.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.setAttribute("data-seen", "");
        seen.unobserve(e.target);
      }),
      { rootMargin: "0px 0px -12% 0px" },
    );
    // The big name at the very bottom of the page can never climb past that margin, so any part of it counts.
    const last = new IntersectionObserver((all) => all.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.setAttribute("data-seen", "");
      last.unobserve(e.target);
    }));
    const watch = () =>
      document.querySelectorAll("[data-r]:not([data-wait])").forEach((el) => {
        el.setAttribute("data-wait", "");
        if (el.getBoundingClientRect().top < innerHeight * 0.88) el.setAttribute("data-seen", "");
        else (el.getAttribute("data-r") === "rise" ? last : seen).observe(el);
      });
    watch();
    const late = new MutationObserver(watch);
    const main = document.getElementById("main");
    if (main) late.observe(main, { childList: true, subtree: true });
    return () => {
      seen.disconnect();
      last.disconnect();
      late.disconnect();
      document.querySelectorAll("[data-wait]:not([data-seen])").forEach((el) => el.removeAttribute("data-wait"));
    };
  }, [path]);
  return null;
}

const listeners = new Set<() => void>();
const isStill = () => document.documentElement.hasAttribute("data-still");

/** Stops the drifting dust, steam and glow for people who find it distracting. */
export function PauseMotion() {
  const still = useSyncExternalStore((f) => { listeners.add(f); return () => { listeners.delete(f); }; }, isStill, () => false);
  return (
    <button className="quiet pause" aria-pressed={still} onClick={() => { document.documentElement.toggleAttribute("data-still"); listeners.forEach((f) => f()); }}>
      {still ? "Play motion" : "Pause motion"}
    </button>
  );
}
