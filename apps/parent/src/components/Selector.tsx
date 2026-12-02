import { ChevronDownIcon } from "@heroicons/react/24/outline";
import type { ReactNode } from "react";
import { PersonShape } from "./Person";

interface Props { leading: ReactNode; label: string; sublabel?: string; ariaLabel: string; onClick?: () => void }

/** 44 px high dropdown row for the child and the club. */
export function Selector({ leading, label, sublabel, ariaLabel, onClick }: Props) {
  return (
    <div className="row"><button type="button" className="selector" aria-label={ariaLabel} aria-haspopup="listbox" onClick={onClick}>
      {leading}
      <span className="selector-text">
        <span className={sublabel ? "selector-title selector-title--sm" : "selector-title"}>{label}</span>
        {sublabel && <span className="selector-sub">{sublabel}</span>}
      </span>
      <ChevronDownIcon className="icon" aria-hidden="true" />
    </button></div>
  );
}

/** Placeholder avatar: the Figma person, scaled to 13 %, on a sunken circle. */
export function Avatar() {
  return (
    <span className="avatar" aria-hidden="true">
      <svg width="32" height="27" viewBox="0 0 243 208"><PersonShape /></svg>
    </span>
  );
}

/** Placeholder crest (a real club crest is not used until rights are confirmed). */
export function Crest() {
  return (
    <svg className="crest" viewBox="0 0 24 28" aria-hidden="true">
      <path d="M12 1 22 4.5v9.4c0 6-4.3 10.3-10 12.6C6.300 24.200 2 19.900 2 13.900V4.500L12 1Z" style={{ fill: "var(--fill-club)" }} />
      <path d="M12 6.500 14 11l4.800.5-3.600 3.200 1.100 4.800L12 17l-4.300 2.500 1.100-4.800L5.200 11.500 10 11l2-4.500Z" style={{ fill: "var(--text-on-fill)" }} />
    </svg>
  );
}
