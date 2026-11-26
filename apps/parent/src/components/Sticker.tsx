/**
 * Player "sticker": cut-out with a white edge and one soft shadow, cut off behind the person selector.
 * Placeholder silhouette (no real photos until rights are confirmed). The edge is the stroke drawn behind the fill.
 */
export function Sticker() {
  const shapes = (
    <>
      <ellipse cx="201" cy="112" rx="40" ry="50" />
      <rect x="187" y="150" width="28" height="56" rx="10" />
      <path d="M58 290 C70 242 130 216 172 206 L230 206 C272 216 332 242 344 290 Z" />
    </>
  );
  return (
    <div className="sticker" aria-hidden="true">
      <svg viewBox="0 0 402 272" preserveAspectRatio="xMidYMin slice">
        <g fill="none" stroke="var(--sticker-edge)" strokeWidth="14" strokeLinejoin="round">{shapes}</g>
        <g style={{ fill: "var(--text-muted)" }}>{shapes}</g>
      </svg>
    </div>
  );
}
