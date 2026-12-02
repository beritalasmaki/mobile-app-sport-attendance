import metalLines from "../assets/metal-lines.png";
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

export function HeroBackground() {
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
        {RINGS.map((r, i) => (
          <circle
            key={r}
            cx="201" cy="250" r={r}
            fill="none" strokeWidth="26"
            opacity={i % 2 === 0 ? 0.4 : 0.22}
            filter="url(#ring-shadow)"
            style={{ stroke: i % 2 === 0 ? "var(--fill-club)" : "var(--accent)" }}
          />
        ))}
        <circle cx="201" cy="250" r="165" fill="none" stroke="url(#metal)" strokeWidth="3" />
        <circle cx="201" cy="250" r="285" fill="none" stroke="url(#metal)" strokeWidth="2" />
        <rect x="11.25" y="53.25" width="379.5" height="241.5" rx="15" fill="none" strokeWidth="2.5" style={{ stroke: "var(--metal-1)" }} />
        <rect x="16.5" y="58.5" width="369" height="231" rx="15.5" fill="none" strokeWidth="1" style={{ stroke: "var(--metal-1)" }} />
      </svg>
      <div className="hero-lines" style={{ backgroundImage: `url(${metalLines})` }} />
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
