import Link from "next/link";
import { Finder } from "@/components/Finder";
import { Hero } from "@/components/Hero";
import { QuestionPlayer } from "@/components/QuestionList";
import { AskButton } from "@/components/Assistant";
import { Breathe } from "@/components/Breathe";
import { Deck } from "@/components/Deck";
import { Closing, FirstVisit, Portrait } from "@/components/Sections";
import { Statement } from "@/components/Statement";
import { Kinds } from "@/components/Kinds";
import { Room } from "@/components/Room";
import { Topics } from "@/components/Topics";
import { faqs } from "@/lib/faq";
import { site } from "@/lib/site";

export default function Home() {
  const t = site.therapist;
  return (
    <>
      <Hero />
      <Finder />
      <Topics />
      <Statement />
      <Room />
      <Kinds />
      <Deck />
      <section className="person">
        <Portrait />
        <div className="person-text">
          <h2 data-r="up">{t.name}</h2>
          <p className="lead" data-r="up">{t.credentials}. {t.title}, specializing in {t.focus}.</p>
          <p data-r="up">Madiha works with children, teens, adults and couples who are in crisis, going through a hard transition, or tired of feeling stuck. She draws on CBT, DBT skills and attachment theory, and shapes each session around you.</p>
          <Link className="btn white" href="/team">Meet Madiha</Link>
        </div>
      </section>
      <FirstVisit />
      <Breathe />
      <section className="asked"><div className="wrap">
        <h2 data-r="up">Ask before you come</h2>
        <QuestionPlayer items={faqs.slice(0, 6)} />
        <div className="row"><AskButton >Ask our AI something else</AskButton><Link href="/questions">See every question</Link></div>
      </div></section>
      <Closing />
    </>
  );
}
