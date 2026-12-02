import React from "react";

type Part = { text: string; accent?: boolean };

/** Section title whose words "ink in" one after another as the reader scrolls to it. */
export default function SectionHeading({ id, eyebrow, parts, lead }: { id: string; eyebrow: string; parts: Part[]; lead?: string }) {
  const words = parts.flatMap((p) => p.text.split(" ").filter(Boolean).map((w) => ({ w, accent: !!p.accent })));
  return (
    <header className="sec-head" data-progress="enter" style={{ "--n": words.length } as React.CSSProperties}>
      <span className="sec-eyebrow" data-reveal="up">{eyebrow}</span>
      <h2 id={id} className="sec-title">
        {words.map((x, i) => (
          <React.Fragment key={`${x.w}-${i}`}>
            <span className={x.accent ? "ink ink-accent" : "ink"} style={{ "--i": i } as React.CSSProperties}>{x.w}</span>{" "}
          </React.Fragment>
        ))}
      </h2>
      {lead && <p className="sec-lead" data-reveal="up">{lead}</p>}
    </header>
  );
}
