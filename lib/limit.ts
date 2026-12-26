import "server-only";
import { NextResponse } from "next/server";

const WINDOW = 5 * 60_000;
const MAX = 25;
const hits = new Map<string, number[]>();

/**
 * Simple per-visitor limit held in memory, to stop one visitor running up the AI bill.
 * If the site ever runs on several servers, swap this for a shared store.
 */
export function limited(req: Request): NextResponse | null {
  const who = req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
  const now = Date.now();
  const recent = (hits.get(who) ?? []).filter((t) => now - t < WINDOW);
  if (recent.length >= MAX) return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  recent.push(now);
  hits.set(who, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (now - v[v.length - 1] > WINDOW) hits.delete(k);
  return null;
}

export const badRequest = () => NextResponse.json({ error: "bad_request" }, { status: 400 });
export const crisis = () => NextResponse.json({ crisis: true });
