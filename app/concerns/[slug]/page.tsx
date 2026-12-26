import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AskButton } from "@/components/Assistant";
import type { Shot } from "@/components/Photo";
import { Closing, PageTop, type Tone } from "@/components/Sections";
import { concernBySlug, concerns } from "@/lib/concerns";

// Where in the room each page looks. Topics not listed use the whole room.
const views: Record<string, { shot?: Shot; at: string; zoom?: number }> = {
  anxiety: { shot: "home", at: "20% 45%" }, depression: { shot: "home", at: "80% 40%" }, adhd: { at: "95% 30%", zoom: 1.2 }, ocd: { at: "60% 95%", zoom: 1.35 },
  "stress-and-burnout": { shot: "home", at: "55% 60%", zoom: 1.15 }, trauma: { at: "80% 45%", zoom: 1.3 }, children: { at: "30% 100%", zoom: 1.4 }, teens: { shot: "home", at: "90% 50%" },
  couples: { at: "20% 55%", zoom: 1.3 }, grief: { at: "15% 60%", zoom: 1.15 },
};

const tones: Tone[] = ["sage", "blue", "mist", "moss"];

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => concerns.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = concernBySlug((await params).slug);
  return c ? { title: c.name, description: c.short } : {};
}

export default async function ConcernPage({ params }: Props) {
  const c = concernBySlug((await params).slug);
  if (!c) notFound();
  const i = concerns.indexOf(c);
  const next = concerns[(i + 1) % concerns.length];
  return (
    <>
      <PageTop title={c.name} tone={tones[i % 4]} {...views[c.slug]}><p className="lead">{c.short}</p></PageTop>
      <section className="heard"><div className="wrap"><h2>It can sound like</h2><ul>{c.sounds.map((s, i) => <li key={s} data-r={i % 2 ? "right" : "left"}>{s}</li>)}</ul></div></section>
      <section className="block"><div className="wrap pair">
        <div><h2>What sessions may look like</h2><p className="lead">{c.sessions}</p><p>A common place to begin is <Link href="/care">{c.session.toLowerCase()}</Link>. You can change direction once you&apos;ve started.</p></div>
        <div><h2>Worth asking at a first visit</h2><ul className="asks">{c.ask.map((q) => <li key={q} data-r="up">{q}</li>)}<li>How will we know if this is helping?</li></ul><AskButton question={`How can your practice help with ${c.name.toLowerCase()}?`}>Ask our AI about this</AskButton></div>
      </div>
      <div className="wrap next"><p className="note">General information, not a diagnosis. If you&apos;re worried about your safety, call or text 988, or call 911.</p><p><Link href="/concerns">All topics</Link><Link href={`/concerns/${next.slug}`}>Next: {next.name}</Link></p></div></section>
      <Closing />
    </>
  );
}
