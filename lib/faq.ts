import { site } from "./site";

export type Faq = { q: string; a: string; pending?: boolean };

export const faqs: Faq[] = [
  {
    q: "What is a Licensed Associate Counselor?",
    a: "An associate counselor holds a master's degree and a state license, and practices under a clinical supervisor while completing the hours for full professional licensure.",
  },
  {
    q: "What happens at a first visit?",
    a: "Mostly a conversation: what brings you in, some background, and what you'd like to change. You choose how much to share, and you agree on next steps together.",
  },
  {
    q: "What if I think medication could help?",
    a: "We don't prescribe medication. If it might help, we can talk about referring you to a psychiatrist or your own doctor.",
  },
  {
    q: "How long does therapy take?",
    a: "It depends on what you're working on. Some people come for a few months and others longer. We'll check in on progress together.",
  },
  {
    q: "Is what I say confidential?",
    a: "What you share in treatment is private, with some legal exceptions, such as when someone may be in serious danger or a child may be at risk. We'll go over these at your first visit. This website's assistant isn't part of treatment, so please don't share private details there.",
  },
  { q: "Can we meet online?", a: "Yes. You need to be in New Jersey at the time of the session." },
  {
    q: "What does it cost, and do you take insurance?",
    a: `${site.fees ?? "Fees and accepted plans are still to be added here."} We'll confirm your cost before the first visit.`,
    pending: !site.fees,
  },
];
