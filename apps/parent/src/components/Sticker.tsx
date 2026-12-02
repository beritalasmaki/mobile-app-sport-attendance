/**
 * Player "sticker" (Figma "Tarra · leikkuri"): cut-out with a white 7 px edge and one soft shadow, cut off behind the person selector.
 * Placeholder silhouette in the proportions of the Figma photo (no real photos until rights are confirmed).
 */
export function Sticker() {
  const shapes = (
    <>
      <ellipse cx="205" cy="112" rx="40" ry="58" />
      <rect x="190" y="158" width="30" height="56" rx="12" />
      <path d="M92 290 C98 244 140 216 186 206 L224 206 C270 216 312 244 318 290 Z" />
    </>
  );
  return (
    <div className="sticker" aria-hidden="true">
      <svg width="402" height="272" viewBox="0 0 402 272">
        <g fill="none" stroke="var(--sticker-edge)" strokeWidth="14" strokeLinejoin="round">{shapes}</g>
        <g style={{ fill: "var(--text-muted)" }}>{shapes}</g>
      </svg>
    </div>
  );
}
