import signal from "../assets/ios-signal.svg";
import wifi from "../assets/ios-wifi.svg";
import battery from "../assets/ios-battery.svg";

/**
 * Club hero, built from the Figma component "Tausta / Seura": base colour, six 26 px rings with a drop shadow
 * (odd = club fill .4, even = accent .22), two metal rings, double metal frame, brushed lines (soft light), inner shadow.
 * All shapes hang from the bottom edge of the hero so the design stays aligned when the hero height changes.
 * The 402 px artwork is centred; the page background shows nothing else because the container clips.
 */
const RINGS = [60, 120, 180, 240, 300, 360];

/** Solid sport marks (24 px grid, one colour, cut-outs via mask) used as faint hero decoration. */
function SportMark({ sport, id }: { sport: "football" | "hockey"; id: string }) {
  if (sport === "hockey") {
    return (
      <>
        <mask id={id}>
          <rect width="24" height="24" fill="#fff" />
          <path d="M5.2 8.6c0-1.4 3.1-2.5 6.8-2.5s6.8 1.1 6.8 2.5" fill="none" stroke="#000" strokeWidth="1.1" strokeLinecap="round" />
        </mask>
        <g mask={`url(#${id})`}>
          <path d="M1.5 8.8v6c0 2.6 4.7 4.5 10.5 4.5s10.5-1.9 10.5-4.5v-6c0 2.6-4.7 4.5-10.5 4.5S1.5 11.4 1.5 8.8Z" />
          <ellipse cx="12" cy="8.8" rx="10.5" ry="4.6" />
        </g>
      </>
    );
  }
  return (
    <>
      <mask id={id}>
        <rect width="24" height="24" fill="#fff" />
        <path d="M12.00 7.70 L16.09 10.67 L14.53 15.48 L9.47 15.48 L7.91 10.67Z" fill="none" stroke="#000" strokeWidth="1.1" strokeLinejoin="round" />
        <path d="M12.00 7.70L12.00 4.60M16.09 10.67L19.04 9.71M14.53 15.48L16.35 17.99M9.47 15.48L7.65 17.99M7.91 10.67L4.96 9.71M12.00 4.60L5.53 3.10M12.00 4.60L18.47 3.10M19.04 9.71L18.47 3.10M19.04 9.71L22.46 15.40M16.35 17.99L22.46 15.40M16.35 17.99L12.00 23.00M7.65 17.99L12.00 23.00M7.65 17.99L1.54 15.40M4.96 9.71L1.54 15.40M4.96 9.71L5.53 3.10" fill="none" stroke="#000" strokeWidth="1.1" strokeLinecap="round" />
      </mask>
      <circle cx="12" cy="12" r="10.5" mask={`url(#${id})`} />
    </>
  );
}

export function HeroBackground({ theme = "blue", sport }: { theme?: string; sport?: "football" | "hockey" }) {
  return (
    <div className="hero-bg" aria-hidden="true">
      <svg className="hero-art" width="402" height="250" viewBox="0 0 402 250" overflow="visible">
        <defs>
          <filter id="ring-shadow" x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
            <feDropShadow dx="0" dy="6" stdDeviation="7" style={{ floodColor: "var(--shadow-depth)" }} />
          </filter>
          <linearGradient id="metal" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#6B7480" />
            <stop offset=".25" stopColor="#B8C0CA" />
            <stop offset=".5" stopColor="#F4F6F8" />
            <stop offset=".75" stopColor="#A3ACB7" />
            <stop offset="1" stopColor="#6B7480" />
          </linearGradient>
        </defs>
        {theme === "blue" && (
          <>
        {RINGS.map((r, i) => (
          <circle
            key={r}
            cx="201" cy="250" r={r}
            fill="none" strokeWidth="26"
            className={i % 2 === 0 ? "ring-a" : "ring-b"}
            filter="url(#ring-shadow)"
          />
        ))}
        <circle cx="201" cy="250" r="165" fill="none" stroke="url(#metal)" strokeWidth="3" />
        <circle cx="201" cy="250" r="285" fill="none" stroke="url(#metal)" strokeWidth="2" />
          </>
        )}
        {theme === "pitch" && (
          <>
            {[0, 134, 268].map((x) => <rect key={x} x={x} y="0" width="67" height="438" style={{ fill: "var(--fill-club)" }} opacity=".35" />)}
            <circle cx="140" cy="410" r="260" style={{ fill: "var(--fill-club)" }} opacity=".55" filter="url(#ring-shadow)" />
            <circle cx="370" cy="30" r="180" style={{ fill: "var(--ring-b-color)" }} opacity=".22" filter="url(#ring-shadow)" />
            <circle cx="70" cy="330" r="210" fill="none" stroke="url(#metal)" strokeWidth="3" />
            <circle cx="330" cy="40" r="150" fill="none" stroke="url(#metal)" strokeWidth="2" />
          </>
        )}
        {theme === "yellow" && (
          <>
            <rect transform="translate(-160 22) rotate(24)" width="90" height="760" style={{ fill: "var(--fill-club)" }} opacity=".9" filter="url(#ring-shadow)" />
            <rect transform="translate(-30 48) rotate(24)" width="90" height="760" style={{ fill: "var(--fill-club)" }} opacity=".5" filter="url(#ring-shadow)" />
            <rect transform="translate(100 74) rotate(24)" width="90" height="760" style={{ fill: "var(--fill-club)" }} opacity=".25" filter="url(#ring-shadow)" />
            <circle cx="300" cy="220" r="150" style={{ fill: "var(--ring-b-color)" }} opacity=".18" filter="url(#ring-shadow)" />
            <circle cx="300" cy="220" r="150" fill="none" stroke="url(#metal)" strokeWidth="4" />
            <circle cx="300" cy="220" r="170" fill="none" stroke="url(#metal)" strokeWidth="1.5" />
            <circle cx="60" cy="380" r="100" fill="none" stroke="url(#metal)" strokeWidth="2" />
          </>
        )}
        {sport && (
          <g className="hero-sport" style={{ fill: "var(--fill-club)", color: "var(--fill-club)", opacity: "var(--ring-b-op)" }}>
            <g transform="translate(296 22) rotate(12 12 12) scale(6.2)"><SportMark sport={sport} id="sport-a" /></g>
            <g transform="translate(18 150) rotate(-18 24 24) scale(3.6)"><SportMark sport={sport} id="sport-b" /></g>
          </g>
        )}
        <rect x="11.25" y="53.25" width="379.5" height="241.5" rx="15" fill="none" strokeWidth="2.5" style={{ stroke: "var(--metal-1)" }} />
        <rect x="16.5" y="58.5" width="369" height="231" rx="15.5" fill="none" strokeWidth="1" style={{ stroke: "var(--metal-1)" }} />
      </svg>
      <div className="hero-lines" />
    </div>
  );
}

/** Decorative iOS status bar for the desktop phone frame only (a real device draws its own). */
export function StatusBar() {
  return (
    <div className="status-bar" aria-hidden="true">
      <span>9:41</span>
      <span className="status-icons">
        <img src={signal} alt="" width="17" height="17" />
        <img src={wifi} alt="" width="17" height="17" />
        <img src={battery} alt="" width="24" height="17" />
      </span>
    </div>
  );
}
