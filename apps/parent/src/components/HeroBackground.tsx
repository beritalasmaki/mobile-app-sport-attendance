/** Club hero: base colour, 26 px concentric rings (club fill / accent), metal rings and double frame, brushed lines. Decorative. */
export function HeroBackground() {
  const radii = [360, 300, 240, 180, 120, 60]; // largest first, as in Figma
  return (
    <div className="hero-bg" aria-hidden="true">
      <svg viewBox="0 0 402 250" preserveAspectRatio="xMidYMax slice">
        <defs>
          <linearGradient id="metal" x1="0" y1="0" x2="1" y2="1">
            {[1, 2, 3, 4, 5].map((n, i) => (
              <stop key={n} offset={i / 4} style={{ stopColor: `var(--metal-${n})` }} />
            ))}
          </linearGradient>
        </defs>
        {radii.map((r) => {
          const odd = (r / 60) % 2 === 1; // 60, 180, 300: club fill; 120, 240, 360: accent
          return (
            <circle key={r} cx="201" cy="250" r={r} fill="none" strokeWidth="26" opacity={odd ? 0.4 : 0.22} style={{ stroke: odd ? "var(--fill-club)" : "var(--accent)" }} />
          );
        })}
        <circle cx="201" cy="250" r="165" fill="none" stroke="url(#metal)" strokeWidth="3" />
        <circle cx="201" cy="250" r="285" fill="none" stroke="url(#metal)" strokeWidth="2" />
        <rect x="10" y="52" width="382" height="244" rx="16" fill="none" stroke="url(#metal)" strokeWidth="2.5" />
        <rect x="16" y="58" width="370" height="232" rx="16" fill="none" stroke="url(#metal)" strokeWidth="1" />
      </svg>
      <div className="hero-lines" />
    </div>
  );
}
