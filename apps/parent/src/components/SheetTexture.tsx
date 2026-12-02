import metalLines from "../assets/metal-lines.png";

/** Hero rings and the brushed lines sunk into the sheet (Figma "Sivu · tausta"). Cards stay solid, so no text sits on the texture. */
export function SheetTexture() {
  return (
    <div className="sheet-texture" aria-hidden="true">
      <svg width="402" height="612" viewBox="0 0 402 612">
        {[360, 300, 240, 180, 120, 60].map((r) => (
          <circle key={r} cx="201" cy="14" r={r} style={{ fill: "var(--fill-club)" }} opacity="var(--texture-ring-opacity)" />
        ))}
      </svg>
      <div className="sheet-lines" style={{ backgroundImage: `url(${metalLines})` }} />
    </div>
  );
}
