import { NextResponse } from "next/server";
import { z } from "zod";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { getClient, logAiError, MODEL, RULES } from "@/lib/ai";
import { badRequest, limited } from "@/lib/limit";
import { guideOptions, savedPlan } from "@/lib/replies";

const Body = z.object({
  who: z.enum(guideOptions.who),
  hard: z.enum(guideOptions.hard),
  hope: z.enum(guideOptions.hope),
});
const Output = z.object({
  session: z.enum(["Individual therapy", "Child or teen therapy", "Couples therapy"]),
  why: z.string(),
  ask: z.array(z.string()),
  bring: z.string(),
});

export async function POST(req: Request) {
  const over = limited(req);
  if (over) return over;
  const body = Body.safeParse(await req.json().catch(() => null));
  if (!body.success) return badRequest();
  const { who, hard, hope } = body.data;

  const client = getClient();
  if (client) {
    try {
      const res = await client.messages.parse({
        model: MODEL,
        max_tokens: 3000,
        system: `${RULES}

TASK: A visitor answered three questions about where to start. Write their first-visit card.
- session: the kind of session that may be a good place to start.
- why: one or two sentences, at most 45 words, phrased as an option and not a clinical judgement.
- ask: exactly three short questions worth asking at the first visit, specific to their answers.
- bring: one small, easy thing to bring or think about beforehand, at most 25 words. Never ask for records or private details.`,
        messages: [{ role: "user", content: `Who it's for: ${who}\nHardest lately: ${hard}\nHoping for: ${hope}` }],
        output_config: { effort: "low", format: zodOutputFormat(Output) },
      });
      if (res.stop_reason === "end_turn" && res.parsed_output?.ask.length)
        return NextResponse.json({ source: "ai", plan: { ...res.parsed_output, ask: res.parsed_output.ask.slice(0, 3) } });
    } catch (error) {
      logAiError("plan", error);
    }
  }
  return NextResponse.json({ source: "saved", plan: savedPlan(who, hard, hope) });
}
