import type { Metadata } from "next";
import { AskButton } from "@/components/Assistant";
import { Closing, PageTop, Portrait } from "@/components/Sections";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Our team", description: "Meet Madiha Abbas, Licensed Associate Counselor at Short Hills Psych." };

export default function Team() {
  const t = site.therapist;
  return (
    <>
      <PageTop title="Meet your therapist" tone="mist" at="8% 45%" zoom={1.1} />
      <section className="person bio">
        <Portrait />
        <div className="person-text">
          <h2>{t.name}</h2>
          <p className="lead">{t.credentials}. {t.title}</p>
          <p>Madiha works with children, teens, adults and couples who are in crisis, going through a hard transition, or tired of feeling stuck. Her experience spans outpatient counseling and inpatient psychiatric care with children and adolescents.</p>
          <p>She draws on CBT, DBT skills, motivational interviewing and attachment theory, and shapes each session around what you need.</p>
          <dl className="defs">
            <div><dt>Specializes in</dt><dd>{t.focus}</dd></div>
            <div><dt>Sees</dt><dd>Children, teens, adults and couples</dd></div>
            <div><dt>Supervision</dt><dd>Practices under the clinical supervision of {t.supervisor}</dd></div>
            <div><dt>License</dt><dd>{t.license ?? <span className="todo">Number to be confirmed</span>}</dd></div>
          </dl>
          <AskButton className="btn white" question="What is a Licensed Associate Counselor, and what does Madiha specialize in?">Ask about Madiha&apos;s work</AskButton>
        </div>
      </section>
      <Closing title="Wondering if it's a good fit?" text="That's a fair question for a first visit. You can ask it before anything else." />
    </>
  );
}
