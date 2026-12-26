import type { Metadata } from "next";
import { Guide } from "@/components/Guide";
import { Split } from "@/components/Sections";

export const metadata: Metadata = { title: "Where to start", description: "Three quick questions, then a card with a first step and things worth asking at a first visit." };

export default function Start() {
  return (
    <Split title="Not sure where to start?" text="Answer three quick questions. Our AI suggests a first step and a few things worth asking at your first visit." tone="blue" shot="light" at="88% 50%" side={<p className="note">General guidance, not a diagnosis or treatment advice. We don&apos;t ask for your name here.</p>}>
      <Guide />
    </Split>
  );
}
