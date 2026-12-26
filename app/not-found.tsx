import Link from "next/link";
import { PageTop } from "@/components/Sections";

export default function NotFound() {
  return (
    <PageTop title="This page isn't here" tone="deep" shot="cat" at="60% 60%">
      <p className="lead">The link may be old. These will get you moving again.</p>
      <div className="row"><Link className="btn white" href="/">Go to the home page</Link><Link className="btn line" href="/concerns">See what we help with</Link></div>
    </PageTop>
  );
}
