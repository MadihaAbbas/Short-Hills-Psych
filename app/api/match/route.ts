import { NextResponse } from "next/server";
import { z } from "zod";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { getClient, logAiError, MODEL, RULES } from "@/lib/ai";
import { concerns, concernSlugs } from "@/lib/concerns";
import { badRequest, crisis, limited } from "@/lib/limit";
import { savedMatch } from "@/lib/replies";
import { isRisky } from "@/lib/safety";

const Body = z.object({ text: z.string().trim().min(3).max(500) });
const Output = z.object({
  crisis: z.boolean(),
  matches: z.array(z.object({ slug: z.enum(concernSlugs), why: z.string() })),
});

const TOPICS = concerns.map((c) => `${c.slug}: ${c.short}`).join("\n");

export async function POST(req: Request) {
  const over = limited(req);
  if (over) return over;
  const body = Body.safeParse(await req.json().catch(() => null));
  if (!body.success) return badRequest();
  const { text } = body.data;
  if (isRisky(text)) return crisis();

  const client = getClient();
  if (client) {
    try {
      const res = await client.messages.parse({
        model: MODEL,
        max_tokens: 3000,
        system: `${RULES}

TASK: A visitor describes what's going on in their own words. Pick the one to three website topics below that are most worth reading, best first. This points to reading, it is not an assessment.
For each, "why" is one sentence of at most 25 words, addressed to the visitor in their language, linking what they wrote to the topic. Never say or imply they have a condition.
Return no matches if nothing fits. Set "crisis" to true, with no matches, if anything suggests risk of harm to anyone.

TOPICS
${TOPICS}`,
        messages: [{ role: "user", content: text }],
        output_config: { effort: "low", format: zodOutputFormat(Output) },
      });
      if (res.stop_reason === "end_turn" && res.parsed_output) {
        if (res.parsed_output.crisis) return crisis();
        return NextResponse.json({ source: "ai", matches: res.parsed_output.matches.slice(0, 3) });
      }
    } catch (error) {
      logAiError("match", error);
    }
  }
  return NextResponse.json({ source: "saved", matches: savedMatch(text) });
}
