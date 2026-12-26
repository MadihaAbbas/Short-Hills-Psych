import type { Metadata } from "next";
import { QuestionList } from "@/components/QuestionList";
import { Closing, PageTop } from "@/components/Sections";
import { faqs } from "@/lib/faq";

export const metadata: Metadata = { title: "Questions", description: "Common questions about first visits, privacy, telehealth, cost and medication." };

export default function Questions() {
  return (
    <>
      <PageTop title="Ask before you come" tone="blue" cut="home-front"><p className="lead">The things people usually want to know before a first visit.</p></PageTop>
      <section className="asked"><div className="wrap"><QuestionList items={faqs} /></div></section>
      <Closing title="Still wondering?" text="Put your question in a visit request and we'll answer you directly." />
    </>
  );
}
