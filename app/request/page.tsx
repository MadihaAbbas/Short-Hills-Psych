import type { Metadata } from "next";
import { connection } from "next/server";
import { RequestForm } from "@/components/RequestForm";
import { Split } from "@/components/Sections";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Request a visit", description: "Ask for a first visit with Short Hills Psych." };

export default async function Request() {
  await connection(); // read the settings when the page is opened, not when it was built
  const contact = [
    { label: "Phone", value: site.phone, href: `tel:${site.phone?.replace(/[^\d+]/g, "")}` },
    { label: "Email", value: site.email, href: `mailto:${site.email}` },
    { label: "Office", value: site.address },
  ];
  return (
    <Split title="Request a first visit" text="Share only what we need to call you back. You can tell us the rest in person." at="74% 50%" side={<>
      <dl className="contact">{contact.map((c) => <div key={c.label}><dt>{c.label}</dt><dd>{c.value ? (c.href ? <a href={c.href}>{c.value}</a> : c.value) : <span className="todo">To be added</span>}</dd></div>)}</dl>
      <p className="note">This form isn&apos;t for emergencies. If you&apos;re in danger, call 911, or call or text 988.</p>
    </>}>
      <RequestForm connected={!!process.env.REQUEST_WEBHOOK_URL} aiReady={!!process.env.ANTHROPIC_API_KEY} />
    </Split>
  );
}
