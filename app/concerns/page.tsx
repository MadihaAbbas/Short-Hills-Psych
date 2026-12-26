import type { Metadata } from "next";
import { Finder } from "@/components/Finder";
import { Sayings } from "@/components/Sayings";
import { Closing, PageTop } from "@/components/Sections";

export const metadata: Metadata = { title: "What we help with", description: "Describe what's going on in your own words, or browse twelve topics we work with." };

export default function Concerns() {
  return (
    <>
      <PageTop title="What we help with" tone="sage" at="20% 45%" zoom={1.25}><p className="lead">You don&apos;t need a diagnosis, or the right word, to reach out.</p></PageTop>
      <Finder />
      <Sayings />
      <Closing />
    </>
  );
}
