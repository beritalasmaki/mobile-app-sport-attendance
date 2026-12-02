/**
 * Player "sticker" (Figma "Tarra · leikkuri"): cut-out with a white 7 px edge and one soft shadow, cut off behind the person selector.
 * Placeholder silhouette taken from the Figma vector (node 402:4234) (no real photos until rights are confirmed).
 */
export function Sticker() {
  // Shapes from the Figma placeholder vector (head circle + shoulders), placed so the shoulders run under the selector.
  const shapes = (
    <g transform="translate(83 64)">
      <path d="M 177 55 C 177 85.376 152.376 110 122 110 C 91.624 110 67 85.376 67 55 C 67 24.624 91.624 0 122 0 C 152.376 0 177 24.624 177 55 Z" />
      <path d="M 7.2 138.5 C -9 160.277 7.2 208 7.2 208 L 235.2 208 C 235.2 208 251.921 159.879 235.2 138.5 C 221.484 120.964 182.2 117.5 182.2 117.5 L 70.7 117.5 C 70.7 117.5 22.789 117.543 7.2 138.5 Z" />
    </g>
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
