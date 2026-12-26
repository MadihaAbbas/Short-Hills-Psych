/**
 * Everything about the practice that may change lives here.
 * A value of null shows on the site as "to be confirmed", so nothing is ever made up.
 */
export const site = {
  name: "Short Hills Psych",
  tagline: "Counseling and therapy",
  description:
    "Counseling and therapy for children, teens, adults and couples in New Jersey, in person or by secure video.",
  phone: null as string | null, // e.g. "(973) 555-0100"
  email: null as string | null,
  address: null as string | null,
  fees: null as string | null, // a sentence about cost and accepted insurance plans
  therapist: {
    name: "Madiha Abbas",
    credentials: "MA, LAC, NCC",
    title: "Licensed Associate Counselor",
    focus: "ADHD and OCD",
    license: null as string | null, // New Jersey licence number
    supervisor: "Dr. Hasan Memon, board certified psychiatrist",
    photo: null as string | null, // put the file in /public and write "/madiha.jpg"
  },
};

export const nav = [
  { href: "/care", label: "Our care" },
  { href: "/concerns", label: "What we help with" },
  { href: "/team", label: "Our team" },
  { href: "/start", label: "Where to start" },
  { href: "/questions", label: "Questions" },
];
