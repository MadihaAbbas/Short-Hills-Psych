import Link from "next/link";
import { concerns } from "@/lib/concerns";

/** Two rows of topics that drift past each other, and further apart as you scroll. */
export function Topics() {
  const rows = [concerns.slice(0, 6), concerns.slice(6)];
  return (
    <section className="topics life" aria-label="Topics we work with">
      {rows.map((row, r) => (
        <div className="belt" key={r}>
          <div>
            {[0, 1, 2].map((copy) => (
              <ul key={copy} aria-hidden={copy > 0 || undefined}>
                {row.map((c) => <li key={c.slug}><Link href={`/concerns/${c.slug}`} tabIndex={copy ? -1 : undefined}>{c.name}</Link></li>)}
              </ul>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
