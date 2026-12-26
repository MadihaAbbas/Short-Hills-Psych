import type { Metadata } from "next";
import { AskButton } from "@/components/Assistant";
import { PageTop } from "@/components/Sections";

export const metadata: Metadata = { title: "How our AI works", description: "What the AI on this website does, what it won't do, and what happens to what you type." };

export default function About() {
  return (
    <>
      <PageTop title="How our AI works" tone="mist" shot="home" at="50% 60%" zoom={1.1}><p className="lead">It helps you find your way around. The therapy is done by a person.</p></PageTop>
      <section className="block"><div className="wrap">
        <dl className="defs">
          <div><dt>What it does</dt><dd>Answers questions about the practice, points you to topics worth reading, suggests a first step, and tidies up the note in a visit request if you ask it to.</dd></div>
          <div><dt>What it won&apos;t do</dt><dd>Diagnose, give treatment or medication advice, or act as a therapist.</dd></div>
          <div><dt>In a crisis</dt><dd>The site checks for signs that someone may be at risk and shows 911 and 988 straight away. The check can miss things, so if you&apos;re worried, call or text 988 now.</dd></div>
          <div><dt>What you type</dt><dd>Questions and notes you send to the AI are processed by Anthropic, the company that provides it. This website doesn&apos;t save them. Your name and contact details in a visit request are never sent to the AI.</dd></div>
          <div><dt>What to leave out</dt><dd>Names, dates of birth and private health details. Keep those for your visit, where they&apos;re protected as part of your care.</dd></div>
          <div><dt>When it&apos;s wrong</dt><dd>AI makes mistakes. Check anything that matters with the practice.</dd></div>
        </dl>
        <AskButton>Ask our AI assistant</AskButton>
      </div></section>
    </>
  );
}
