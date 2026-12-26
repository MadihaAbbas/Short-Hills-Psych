import Link from "next/link";
import { site } from "@/lib/site";
import { AskButton } from "./Assistant";
import { Cut, Photo, type CutName, type Shot } from "./Photo";
import { LampOn } from "./LampOn";

type View = { shot?: Shot; at?: string; zoom?: number };
export type Tone = "sage" | "mist" | "moss" | "blue" | "deep";

/** The top of every inner page: a field of colour, large lettering, and either a framed photo or a cut-out standing on the edge. */
export function PageTop({ title, tone = "sage", cut, shot = "room", at = "50% 40%", zoom = 1, children }: View & { title: string; tone?: Tone; cut?: CutName; children?: React.ReactNode }) {
  return (
    <section className={`page-top ${tone} ${cut ? "with-cut" : ""}`}>
      <div className="page-title"><h1 className="mask"><span>{title}</span></h1>{children}</div>
      <div className="page-photo" aria-hidden="true">{cut ? <Cut name={cut} first sizes="(max-width: 899px) 120vw, 65vw" /> : <Photo shot={shot} at={at} zoom={zoom} first sizes="(max-width: 899px) 100vw, 60vw" />}</div>
    </section>
  );
}

/** Photo and title on one side, something to do on the other. */
export function Split({ title, text, tone = "moss", shot = "room", at = "50% 50%", children, side }: View & { title: string; text: string; tone?: Tone; side: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="split">
      <div className={`split-photo ${tone}`}>
        <div className="split-text"><h1 className="mask"><span>{title}</span></h1><p className="lead">{text}</p>{side}</div>
        <div className="split-pic" aria-hidden="true"><Photo shot={shot} at={at} first sizes="(max-width: 899px) 100vw, 45vw" /></div>
      </div>
      <div className="split-work">{children}</div>
    </section>
  );
}

export function Portrait() {
  const t = site.therapist;
  return (
    <div className="portrait" data-r="wipe">
      {t.photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={t.photo} alt={`${t.name}, ${t.title}`} />
      ) : (
        <><Photo shot="shelf" at="50% 40%" sizes="(max-width: 899px) 100vw, 50vw" /><p className="todo">Madiha&apos;s photo goes here</p></>
      )}
    </div>
  );
}

const visit: { title: string; text: string; tone: Tone; picture: React.ReactNode }[] = [
  { title: "Reach out", text: "Send a short request or call. A sentence is enough.", tone: "sage", picture: <Photo shot="table" at="40% 60%" sizes="(max-width: 899px) 90vw, 45vw" /> },
  { title: "Find your fit", text: "We talk through what you need and which kind of sessions fit.", tone: "blue", picture: <Photo shot="room" at="18% 62%" zoom={1.5} sizes="(max-width: 899px) 90vw, 70vw" /> },
  { title: "Settle in", text: "Come in or join by video. We go at your pace and agree on a plan together.", tone: "moss", picture: <Photo shot="home" at="70% 60%" sizes="(max-width: 899px) 90vw, 45vw" /> },
];

/** Three cards that slide up and settle on top of each other. */
export function FirstVisit() {
  return (
    <section className="visit">
      <div className="wrap">
        <h2 data-r="up">What the first visit is like</h2>
        <ol>{visit.map((v, i) => <li key={v.title} className={v.tone} style={{ "--n": i } as React.CSSProperties}><div><h3>{v.title}</h3><p>{v.text}</p></div><div className="visit-photo" aria-hidden="true">{v.picture}</div></li>)}</ol>
        <div className="row"><Link className="btn" href="/start">Get a first-visit card</Link><p className="note">Three quick questions, no name needed.</p></div>
      </div>
    </section>
  );
}

export function Closing({ title = "The lamp's on whenever you're ready", text = "A sentence is enough to begin. You can tell us the rest in person." }) {
  return (
    <LampOn title={title}>
      <div className="closing-foot"><p className="lead">{text}</p><div className="row"><Link className="btn white" href="/request">Request a visit</Link><AskButton className="btn line">Ask our AI first</AskButton></div></div>
    </LampOn>
  );
}
