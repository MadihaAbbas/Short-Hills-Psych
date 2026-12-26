import type { Metadata } from "next";
import { Photo, type Shot } from "@/components/Photo";
import { Closing, FirstVisit, PageTop } from "@/components/Sections";

export const metadata: Metadata = { title: "Our care", description: "Individual, child, teen and couples therapy in New Jersey, in person or by secure video." };

const kinds: { title: string; text: string; list: string[]; shot: Shot; at: string; zoom: number }[] = [
  { title: "Individual therapy", text: "For adults working through anxiety, low mood, stress, life changes or relationships.", list: ["CBT and DBT skills", "Motivational interviewing", "Attachment-informed care"], shot: "light", at: "88% 50%", zoom: 1 },
  { title: "Children and teens", text: "Age-appropriate sessions for young people, with parents and caregivers involved.", list: ["Children", "Teens", "Parent and caregiver support"], shot: "room", at: "40% 100%", zoom: 1.6 },
  { title: "Couples therapy", text: "Work on how you talk and listen, whether it's one argument on repeat or a decision you share.", list: ["How you talk and listen", "Distance and conflict", "Decisions you share"], shot: "room", at: "18% 55%", zoom: 1.3 },
  { title: "Therapy by video", text: "The same therapist and the same sessions, from wherever you're comfortable. You need to be in New Jersey at the time of the session.", list: ["Secure video", "Your own space", "For any kind of session above"], shot: "home", at: "80% 60%", zoom: 1 },
];

const approaches = [
  { name: "CBT", full: "Cognitive behavioral therapy", text: "Looks at how thoughts, feelings and actions feed each other, and tries out small changes to see what shifts." },
  { name: "DBT skills", full: "Dialectical behavior therapy skills", text: "Practical ways to ride out strong feelings, stay present and ask for what you need." },
  { name: "Motivational interviewing", full: "For when part of you isn't sure", text: "A conversation that helps you work out your own reasons for change, without being pushed." },
  { name: "Attachment theory", full: "How you connect with people", text: "Considers how early relationships shape the way you trust, argue, and ask for comfort now." },
];

export default function Care() {
  return (
    <>
      <PageTop title="Therapy that fits who's on the sofa" tone="moss" cut="couple"><p className="lead">A steady, private space to understand what&apos;s happening and practice what helps.</p></PageTop>
      {kinds.map((k) => (
        <section className="kind" key={k.title}>
          <div className="kind-photo" data-r="wipe" aria-hidden="true"><Photo shot={k.shot} at={k.at} zoom={k.zoom} sizes="(max-width: 899px) 100vw, 60vw" /></div>
          <div className="kind-text"><h2 data-r="up">{k.title}</h2><p data-r="up">{k.text}</p><ul data-r="up">{k.list.map((l) => <li key={l}>{l}</li>)}</ul></div>
        </section>
      ))}
      <section className="block deep"><div className="wrap">
        <h2>How we work</h2>
        <p className="lead">These are the approaches Madiha draws on. You don&apos;t need to choose one. That&apos;s part of the first conversations.</p>
        <dl className="defs">{approaches.map((a) => <div key={a.name} data-r="up"><dt>{a.name}</dt><dd><b>{a.full}.</b> {a.text}</dd></div>)}</dl>
        <p className="note">We offer therapy only and don&apos;t prescribe medication. If medication might help, we can talk about referring you to a psychiatrist or your own doctor.</p>
      </div></section>
      <FirstVisit />
      <Closing />
    </>
  );
}
