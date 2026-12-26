import { NextResponse } from "next/server";
import { z } from "zod";
import { badRequest, limited } from "@/lib/limit";

const Body = z.object({
  name: z.string().trim().min(1).max(60),
  contact: z.string().trim().min(5).max(120),
  type: z.string().max(60),
  note: z.string().trim().max(600),
});

/** Passes a visit request to the address in REQUEST_WEBHOOK_URL. Nothing is stored or logged here. */
export async function POST(req: Request) {
  const over = limited(req);
  if (over) return over;
  const body = Body.safeParse(await req.json().catch(() => null));
  if (!body.success) return badRequest();
  const url = process.env.REQUEST_WEBHOOK_URL;
  if (!url) return NextResponse.json({ error: "not_connected" }, { status: 503 });
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body.data),
      signal: AbortSignal.timeout(15_000),
    });
    if (!res.ok) throw new Error(String(res.status));
    return NextResponse.json({ sent: true });
  } catch {
    console.error("[request] delivery failed");
    return NextResponse.json({ error: "delivery_failed" }, { status: 502 });
  }
}
