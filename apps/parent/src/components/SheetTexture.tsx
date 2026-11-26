/** Hero rings and brushed lines sunk into the sheet as tone-on-tone elements. Cards stay solid, so no text sits on the texture. */
export function SheetTexture() {
  return (
    <div className="sheet-texture" aria-hidden="true">
      <svg viewBox="0 0 402 612" preserveAspectRatio="xMidYMin slice">
        {[360, 300, 240, 180, 120, 60].map((r) => (
          <circle key={r} cx="201" cy="14" r={r} style={{ fill: "var(--fill-club)" }} opacity="var(--texture-ring-opacity)" />
        ))}
      </svg>
      <div className="sheet-lines" />
    </div>
  );
}
