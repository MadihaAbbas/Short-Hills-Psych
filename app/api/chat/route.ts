import { z } from "zod";
import { getClient, logAiError, MODEL, RULES } from "@/lib/ai";
import { badRequest, crisis, limited } from "@/lib/limit";
import { savedReply } from "@/lib/replies";
import { isRisky } from "@/lib/safety";

const Body = z.object({
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().trim().min(1).max(3000) }))
    .min(1)
    .max(12),
});

const saved = (question: string) =>
  new Response(savedReply(question), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "X-Answer": "saved", "Cache-Control": "no-store" },
  });

export async function POST(req: Request) {
  const over = limited(req);
  if (over) return over;
  const body = Body.safeParse(await req.json().catch(() => null));
  if (!body.success) return badRequest();
  const { messages } = body.data;
  const last = messages[messages.length - 1];
  if (last.role !== "user" || messages[0].role !== "user" || last.content.length > 600) return badRequest();
  if (isRisky(last.content)) return crisis();

  const client = getClient();
  if (!client) return saved(last.content);

  const stream = client.beta.messages.stream(
    {
      model: MODEL,
      max_tokens: 4000,
      system: RULES,
      messages,
      output_config: { effort: "low" },
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
    },
    { signal: req.signal },
  );
  const events = stream[Symbol.asyncIterator]();

  // Wait for the first words before answering, so an early failure can still use a saved answer.
  const nextText = async (): Promise<string | null> => {
    for (;;) {
      const { value, done } = await events.next();
      if (done) return null;
      if (value.type === "content_block_delta" && value.delta.type === "text_delta") return value.delta.text;
    }
  };

  let first: string | null;
  try {
    first = await nextText();
  } catch (error) {
    logAiError("chat", error);
    return saved(last.content);
  }
  if (first === null) return saved(last.content);

  const encoder = new TextEncoder();
  let pending: string | null = first;
  return new Response(
    new ReadableStream<Uint8Array>({
      async pull(controller) {
        try {
          const text = pending ?? (await nextText());
          pending = null;
          if (text === null) controller.close();
          else controller.enqueue(encoder.encode(text));
        } catch (error) {
          logAiError("chat", error);
          controller.error(error);
        }
      },
      cancel: () => stream.abort(),
    }),
    { headers: { "Content-Type": "text/plain; charset=utf-8", "X-Answer": "ai", "Cache-Control": "no-store" } },
  );
}
