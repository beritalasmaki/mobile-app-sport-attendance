import { CheckIcon, ChevronDownIcon } from "@heroicons/react/24/outline";
import { useEffect, useRef, useState, type ReactNode } from "react";

/** Current colour mode of the document (light/dark), kept in sync with the theme switcher. */
function useDocMode() {
  const read = () => document.documentElement.dataset.mode ?? "light";
  const [mode, setMode] = useState(read);
  useEffect(() => {
    const mo = new MutationObserver(() => setMode(read()));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-mode"] });
    return () => mo.disconnect();
  }, []);
  return mode;
}
import type { Club, Member } from "@club-coach/shared";
import { PersonShape } from "./Person";
import { photoFor } from "./photos";

export interface Option { id: string; label: string; sublabel?: string; leading: ReactNode }

/** Closes a dropdown on outside press and Escape. */
function useDismiss(open: boolean, close: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const down = (e: PointerEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) close(); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    document.addEventListener("pointerdown", down);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("pointerdown", down); document.removeEventListener("keydown", key); };
  }, [open, close]);
  return ref;
}

/** The open list of a dropdown (Figma kit "Valikko"): one row per option, the chosen one marked with a check. */
export function Menu({ options, value, label, onPick, align }: { options: Option[]; value: string; label: string; onPick: (id: string) => void; align?: "end" }) {
  return (
    <ul className={align === "end" ? "menu menu--end" : "menu"} role="listbox" aria-label={label}>
      {options.map((o) => (
        <li key={o.id} role="presentation">
          <button type="button" role="option" aria-selected={o.id === value} className="menu-item" onClick={() => onPick(o.id)}>
            {o.leading}
            <span className="selector-text">
              <span className={o.sublabel ? "selector-title selector-title--sm" : "selector-title selector-title--sm"}>{o.label}</span>
              {o.sublabel && <span className="selector-sub">{o.sublabel}</span>}
            </span>
            {o.id === value && <CheckIcon className="icon icon--accent" aria-hidden="true" />}
          </button>
        </li>
      ))}
    </ul>
  );
}

interface Props { options: Option[]; value: string; onChange: (id: string) => void; ariaLabel: string; menuLabel: string }

/** 44 px high dropdown row for the child and the club. Opens a Menu below it. */
export function Selector({ options, value, onChange, ariaLabel, menuLabel }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useDismiss(open, () => setOpen(false));
  const cur = options.find((o) => o.id === value) ?? options[0];
  return (
    <div className={open ? "row row--open" : "row"} ref={ref}>
      <div className="selector-wrap">
        <button type="button" className="selector" aria-label={ariaLabel} aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          {cur.leading}
          <span className="selector-text">
            <span className={cur.sublabel ? "selector-title selector-title--sm" : "selector-title"}>{cur.label}</span>
            {cur.sublabel && <span className="selector-sub">{cur.sublabel}</span>}
          </span>
          <ChevronDownIcon className="icon chev" aria-hidden="true" />
        </button>
        {open && <Menu options={options} value={cur.id} label={menuLabel} onPick={(id) => { onChange(id); setOpen(false); }} />}
      </div>
    </div>
  );
}

/** Compact context dropdown in the Tapahtumat header: one choice of child + team, grouped by child. */
export function ContextPick({ members, childId, clubId, onPick }: { members: Member[]; childId: string; clubId: string; onPick: (childId: string, clubId: string) => void }) {
  const [open, setOpen] = useState(false);
  const ref = useDismiss(open, () => setOpen(false));
  const child = members.find((m) => m.id === childId) ?? members[0];
  const club = child.clubs.find((c) => c.id === clubId) ?? child.clubs[0];
  return (
    <div className="pick-wrap" ref={ref}>
      <button type="button" className="person-pick context-pick" aria-label={`Valittu: ${child.firstName}, ${club.name}, ${club.team}. Vaihda lasta tai joukkuetta`} aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <Crest club={club} />
        <span className="selector-text">
          <span className="selector-title selector-title--sm">{child.firstName}</span>
          <span className="selector-sub">{club.team}</span>
        </span>
        <ChevronDownIcon className="icon chev" aria-hidden="true" />
      </button>
      {open && (
        <div className="menu menu--end" role="listbox" aria-label="Valitse lapsi ja joukkue">
          {members.map((m) => (
            <div key={m.id} role="group" aria-label={`${m.firstName} ${m.lastName}`} className="menu-group">
              <span className="menu-group-title">{m.firstName} {m.lastName}</span>
              {m.clubs.map((c) => {
                const on = m.id === child.id && c.id === club.id;
                return (
                  <button key={c.id} type="button" role="option" aria-selected={on} className="menu-item" onClick={() => { onPick(m.id, c.id); setOpen(false); }}>
                    <Crest club={c} />
                    <span className="selector-text">
                      <span className="selector-title selector-title--sm">{c.name}</span>
                      <span className="selector-sub">{c.team}</span>
                    </span>
                    {on && <CheckIcon className="icon icon--accent" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/** Placeholder avatar: the Figma person, scaled to 13 %, on a sunken circle. */
export function Avatar({ theme }: { theme?: string }) {
  const photo = photoFor(theme);
  if (photo) return <span className="avatar avatar--photo" aria-hidden="true"><img src={photo.url} alt="" /></span>;
  return (
    <span className="avatar" aria-hidden="true">
      <svg width="32" height="27" viewBox="0 0 243 208"><PersonShape /></svg>
    </span>
  );
}

/** Placeholder crests, one shape per club. A crest always wears its own club's colours (it re-scopes the theme tokens), whatever theme is active.
 *  one shape per club (real crests are not used until rights are confirmed). */
export function Crest({ club }: { club: Club }) {
  const kind = club.crest;
  const mode = useDocMode();
  const fill = { fill: "var(--fill-club)" }, on = { fill: "var(--text-on-fill)" };
  return (
    <svg className="crest" viewBox="0 0 24 28" aria-hidden="true" data-theme={club.theme} data-mode={mode}>
      {kind === "shield" && (<>
        <path d="M12 1 22 4.5v9.4c0 6-4.3 10.3-10 12.6C6.300 24.200 2 19.900 2 13.900V4.500L12 1Z" style={fill} />
        <path d="M12 6.500 14 11l4.800.5-3.600 3.200 1.100 4.800L12 17l-4.300 2.500 1.100-4.800L5.200 11.500 10 11l2-4.500Z" style={on} />
      </>)}
      {kind === "round" && (<>
        <circle cx="12" cy="14" r="12" style={fill} />
        <circle cx="12" cy="14" r="9.500" fill="none" strokeWidth="1.200" style={{ stroke: "var(--text-on-fill)" }} />
        <path d="M12 9.200 16.600 12.500 14.800 17.900H9.200L7.400 12.500Z" style={on} />
      </>)}
      {kind === "hex" && (<>
        <path d="M12 1 22 7v14l-10 6L2 21V7l10-6Z" style={fill} />
        <path d="M12 7 18 14l-6 7-6-7 6-7Z" style={on} />
        <circle cx="12" cy="14" r="2.200" style={fill} />
      </>)}
    </svg>
  );
}
