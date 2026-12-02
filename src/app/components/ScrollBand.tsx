import React from "react";

/** A large, quiet line of words that glides sideways while the page scrolls. */
export default function ScrollBand({ words, reverse = false }: { words: string[]; reverse?: boolean }) {
  const line = [...words, ...words, ...words];
  return (
    <div className={reverse ? "band band-reverse" : "band"} data-progress="pass" aria-hidden="true">
      <div className="band-track">
        {line.map((w, i) => (
          <span key={`${w}-${i}`} className={i % 2 ? "band-word band-outline" : "band-word"}>{w}</span>
        ))}
      </div>
    </div>
  );
}
