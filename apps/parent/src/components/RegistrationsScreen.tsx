import { useId, useMemo, useState } from "react";
import { useSlider } from "../useSlider";
import { ArrowLeftIcon, CheckCircleIcon, ChevronRightIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import type { Registration } from "@club-coach/shared";

type Tab = "club" | "mine" | "other";
const TABS: { id: Tab; label: string; hint: string }[] = [
  { id: "club", label: "Seuran omat", hint: "Seuran omat ilmoittautumiset, esim. leirit ja turnaukset." },
  { id: "mine", label: "Omat", hint: "Ilmoittautumiset, joihin olet jo ilmoittautunut." },
  { id: "other", label: "Muut", hint: "Muiden seurojen ilmoittautumiset." },
];

const fmt = (iso: string) => {
  const d = new Date(iso);
  return `${d.getDate()}.${d.getMonth() + 1}.${d.getFullYear()} klo ${String(d.getHours())}.${String(d.getMinutes()).padStart(2, "0")}`;
};

interface Props { items: Registration[]; onToggle: (id: string) => void; onBack: () => void }

/** Ilmoittautumiset (Figma "Ilmoittautumiset"): sign-ups to teams, camps and tournaments, separate from single events. */
export function RegistrationsScreen({ items, onToggle, onBack }: Props) {
  const [tab, setTab] = useState<Tab>("club");
  const [query, setQuery] = useState("");
  const searchId = useId();
  const tabsRef = useSlider<HTMLDivElement>('[aria-selected="true"]', tab);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((r) => {
      if (tab === "club" && !(r.ownClub && !r.registered)) return false;
      if (tab === "mine" && !r.registered) return false;
      if (tab === "other" && !(!r.ownClub && !r.registered)) return false;
      return !q || r.title.toLowerCase().includes(q);
    });
  }, [items, tab, query]);

  return (
    <div className="events">
      <header className="ev-header">
        <div className="ev-titles">
          <h1>Ilmoittautumiset</h1>
          <p>Ilmoittaudu joukkueisiin tai leireille</p>
        </div>
        <button type="button" className="icon-btn" aria-label="Takaisin" onClick={onBack}><ArrowLeftIcon className="icon" aria-hidden="true" /></button>
      </header>
      <div className="ev-pad">
        <label className="search" htmlFor={searchId}>
          <MagnifyingGlassIcon className="icon" aria-hidden="true" />
          <input id={searchId} type="search" placeholder="Hae ilmoittautumisia" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
      </div>
      <div className="ev-pad">
        <div className="tabs" role="tablist" aria-label="Ilmoittautumisten näkymä" ref={tabsRef}>
          {TABS.map((t) => (
            <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} className="tab" onClick={() => setTab(t.id)}><span>{t.label}</span></button>
          ))}
        </div>
      </div>
      <p className="ev-hint">{TABS.find((t) => t.id === tab)!.hint}</p>
      <div className="ev-pad ev-list" aria-live="polite" key={tab}>
        {visible.length === 0 ? (
          <p className="ev-empty">Ei ilmoittautumisia. Kokeile toista välilehteä tai tyhjennä haku.</p>
        ) : (
          visible.map((r) => (
            <button key={r.id} type="button" className="card reg-card" onClick={() => onToggle(r.id)} aria-label={`${r.title}. ${r.registered ? "Ilmoittauduttu, peru napauttamalla" : "Ilmoittaudu napauttamalla"}`}>
              <span className="reg-body">
                <span className="reg-kicker">{r.registered ? <><CheckCircleIcon className="icon icon--sm" aria-hidden="true" />Ilmoittauduttu</> : "Ilmoittaudu"}</span>
                <b className="reg-title">{r.title}</b>
                <span className="reg-meta">Ilmoittaudu viimeistään {fmt(r.deadline)}</span>
              </span>
              <ChevronRightIcon className="icon" aria-hidden="true" />
            </button>
          ))
        )}
      </div>
    </div>
  );
}
