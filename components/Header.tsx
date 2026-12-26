"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [away, setAway] = useState(false);
  // Out of the way while reading down, back as soon as you scroll up.
  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      if (Math.abs(scrollY - last) < 6) return;
      setAway(scrollY > last && scrollY > 300);
      last = scrollY;
    };
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`head ${away && !open ? "away" : ""} ${open ? "open" : ""}`} onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <Link className="logo" href="/" onClick={() => setOpen(false)}>{site.name}</Link>
      <button className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      <nav id="nav" aria-label="Main">
        {nav.map((n) => (
          <Link key={n.href} href={n.href} aria-current={path === n.href || path.startsWith(`${n.href}/`) ? "page" : undefined} onClick={() => setOpen(false)}>{n.label}</Link>
        ))}
        <Link className="visit-link" href="/request" onClick={() => setOpen(false)}>Request a visit</Link>
      </nav>
    </header>
  );
}
