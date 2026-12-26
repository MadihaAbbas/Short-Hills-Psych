import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import Link from "next/link";
import { AssistantProvider } from "@/components/Assistant";
import { Dock } from "@/components/Dock";
import { Header } from "@/components/Header";
import { Motion } from "@/components/Motion";
import { nav, site } from "@/lib/site";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display", axes: ["opsz"] });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: { default: `${site.name} | ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
  // Draft: remove this line when the site is ready to be found by search engines.
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: "#fdfaf3", interactiveWidget: "resizes-content" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <AssistantProvider>
          <Motion />
          <Header />
          <main id="main" tabIndex={-1}>{children}</main>
          <footer>
            <div className="wrap">
              <p className="help">If you&apos;re in danger or thinking about ending your life, call <a href="tel:911">911</a>, or <a href="tel:988">call</a> or <a href="sms:988">text 988</a> any time.</p>
              <nav aria-label="Footer">
                {nav.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
                <Link href="/request">Request a visit</Link>
                <Link href="/assistant">How our AI works</Link>
              </nav>
              <p className="note">This website and its AI assistant give general information. They don&apos;t provide diagnosis, treatment or emergency care, and using them doesn&apos;t create a clinician and patient relationship.</p>
              <p className="sign" data-r="rise" aria-label={site.name} role="img">{Array.from(site.name, (l, i) => <span key={i} style={{ "--n": i } as React.CSSProperties}>{l === " " ? "\u00a0" : l}</span>)}</p>
            </div>
          </footer>
          <Dock />
        </AssistantProvider>
      </body>
    </html>
  );
}
