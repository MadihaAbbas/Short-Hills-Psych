import { concerns, type SessionType } from "./concerns";

/** Saved answers, used whenever the live AI is not connected or not reachable. */
export function savedReply(question: string): string {
  const t = question.toLowerCase();
  const about = concerns.find((c) => t.includes(c.name.toLowerCase()));
  if (/cost|fee|price|insur|\bpay/.test(t))
    return "The practice will confirm fees and insurance with you before your first visit. You can ask about it on the Request a visit page.";
  if (/first (visit|session|appointment)|expect/.test(t))
    return "A first visit is mostly a conversation: what brings you in, some background, and what you'd like to change. You choose how much to share, and you'll agree on next steps together.";
  if (/psychiat|medic|prescri/.test(t))
    return "Short Hills Psych offers therapy only and doesn't prescribe medication. If it might help, you can talk about a referral with your therapist.";
  if (/online|tele|video|virtual|remote/.test(t))
    return "Yes, telehealth is available if you're in New Jersey during the session.";
  if (/confiden|privat/.test(t))
    return "What you share in treatment is private, with some legal exceptions such as serious danger. This assistant isn't part of treatment, so please keep private details for your visit.";
  if (/teen|child|kid|son\b|daughter/.test(t))
    return "Yes. Madiha works with children and teens as well as adults and couples, and caregivers are part of the process.";
  if (about) return `${about.short} ${about.sessions}`;
  if (/kind|type|couple|offer|service/.test(t))
    return "We offer individual therapy for adults, therapy for children and teens with caregivers involved, and couples therapy, in person or by video.";
  if (/who|therapist|madiha|counselor/.test(t))
    return "Madiha Abbas is a Licensed Associate Counselor who works with children, teens, adults and couples. She specializes in ADHD and OCD.";
  return "I only have a few saved answers right now. The Questions page may help, or you can put your question in a visit request and the practice can answer you directly.";
}

export type Match = { slug: string; why: string };

export function savedMatch(text: string): Match[] {
  return concerns
    .map((c) => ({ c, hits: text.match(new RegExp(c.words.source, "gi"))?.length ?? 0 }))
    .filter((x) => x.hits > 0)
    .sort((a, b) => b.hits - a.hits)
    .slice(0, 3)
    .map(({ c }) => ({ slug: c.slug, why: c.short }));
}

export const guideOptions = {
  who: ["Me", "My child", "My teen", "My partner and me"],
  hard: [...concerns.filter((c) => !["children", "teens", "couples"].includes(c.slug)).map((c) => c.name), "I'm not sure how to describe it"],
  hope: ["Someone to talk to", "Practical coping skills", "Help for my relationship", "I'm not sure yet"],
} as const;

export type Plan = { session: SessionType; why: string; ask: string[]; bring: string };

export function savedPlan(who: string, hard: string, hope: string): Plan {
  const topic = concerns.find((c) => c.name === hard);
  const session: SessionType =
    who === "My partner and me" ? "Couples therapy" : who === "Me" ? "Individual therapy" : "Child or teen therapy";
  const why =
    session === "Couples therapy"
      ? "Coming together may be a good place to start, so you can both say what's been hardest and hear it from each other."
      : session === "Child or teen therapy"
        ? "Sessions fitted to their age may be a good place to start, with you involved so the skills carry on at home."
        : hope === "Help for my relationship"
          ? "Sessions of your own may be a good place to start. Couples sessions are also an option if your partner would like to join."
          : "One-to-one sessions may be a good place to start. You can talk about what's been hardest and decide together what comes next.";
  return {
    session,
    why,
    ask: [...(topic?.ask ?? ["What would the first few sessions look like?", "How often would we meet?"]), "How will we know if this is helping?"].filter((q, i, a) => a.indexOf(q) === i).slice(0, 3),
    bring: "One example from the past week, however small. It gives you both somewhere to begin.",
  };
}
