import { Photo, type Shot } from "./Photo";

const words = "Some weeks are heavier [table] than others. Talk with a counselor who listens closely [light] and helps you find steadier ground. You don't need a diagnosis, or the right word, [cat] to begin.".split(" ");

/** Held in place while the words light up with the scroll, with small photos opening between them. */
export function Statement() {
  return (
    <section className="statement">
      <p className="wrap">
        {words.map((w, i) => {
          const at = (i / words.length) * 78;
          const style = { "--at": `${at}%`, "--to": `${at + 12}%` } as React.CSSProperties;
          const shot = w.match(/^\[(.+)\]$/)?.[1] as Shot | undefined;
          return shot
            ? <span key={i} className="peek" style={style} aria-hidden="true"><Photo shot={shot} at={shot === "light" ? "88% 40%" : "50% 55%"} sizes="240px" /></span>
            : <span key={i} style={style}>{w} </span>;
        })}
      </p>
    </section>
  );
}
