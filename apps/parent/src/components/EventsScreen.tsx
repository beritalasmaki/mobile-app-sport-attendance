import { useId, useMemo, useState } from "react";
import { useSlider } from "../useSlider";
import { ChevronDownIcon, MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import type { Child, EventItem, EventType, Rsvp } from "@club-coach/shared";
import { Avatar } from "./Selector";
import { EventCard } from "./EventCard";

type Tab = "upcoming" | "mine" | "other";
const TABS: { id: Tab; label: string; hint: string }[] = [
  { id: "upcoming", label: "Tulevat", hint: "Tulevat harjoitukset ja ottelut, joihin voit ilmoittautua." },
  { id: "mine", label: "Omat", hint: "Tapahtumat, joihin olet ilmoittautunut." },
  { id: "other", label: "Muut", hint: "Seuran muiden joukkueiden tapahtumat." },
];
const CHIPS: { id: "all" | EventType; label: string }[] = [
  { id: "all", label: "Kaikki" },
  { id: "training", label: "Harjoitukset" },
  { id: "match", label: "Ottelut" },
];

interface Props { child: Child; events: EventItem[]; onRsvp: (id: string, value: Rsvp) => void }

/** Tapahtumat (Figma mid-fi "Events · list"): header, child selector, search, tabs, filter chips, event cards with sign-up. */
export function EventsScreen({ child, events, onRsvp }: Props) {
  const [tab, setTab] = useState<Tab>("upcoming");
  const [chip, setChip] = useState<"all" | EventType>("all");
  const [query, setQuery] = useState("");
  const searchId = useId();
  const tabsRef = useSlider<HTMLDivElement>('[aria-selected="true"]', tab);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return events.filter((e) => {
      if (tab === "upcoming" && !e.ownTeam) return false;
      if (tab === "mine" && !(e.ownTeam && e.rsvp === "going")) return false;
      if (tab === "other" && e.ownTeam) return false;
      if (chip !== "all" && e.type !== chip) return false;
      return !q || `${e.title} ${e.place} ${e.team}`.toLowerCase().includes(q);
    });
  }, [events, tab, chip, query]);

  const hint = TABS.find((t) => t.id === tab)!.hint;
  return (
    <div className="events">
      <header className="ev-header">
        <div className="ev-titles">
          <h1>Tapahtumat</h1>
          <p>Ilmoittaudu harjoituksiin ja otteluihin</p>
        </div>
        <button type="button" className="person-pick" aria-label={`Valittu henkilö: ${child.firstName} ${child.lastName}. Vaihda henkilöä`} aria-haspopup="listbox">
          <Avatar />
          <span className="person-pick-name">{child.firstName}</span>
          <ChevronDownIcon className="icon" aria-hidden="true" />
        </button>
      </header>
      <div className="ev-pad">
        <label className="search" htmlFor={searchId}>
          <MagnifyingGlassIcon className="icon" aria-hidden="true" />
          <input id={searchId} type="search" placeholder="Hae tapahtumia" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
      </div>
      <div className="ev-pad">
        <div className="tabs" role="tablist" aria-label="Tapahtumien näkymä" ref={tabsRef}>
          {TABS.map((t) => (
            <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} className="tab" onClick={() => setTab(t.id)}>
              <span>{t.label}</span>
            </button>
          ))}
        </div>
      </div>
      <p className="ev-hint">{hint}</p>
      <div className="ev-pad chips" role="group" aria-label="Rajaa tapahtumatyypin mukaan">
        {CHIPS.map((c) => (
          <button key={c.id} type="button" className="chip" aria-pressed={chip === c.id} onClick={() => setChip(c.id)}>{c.label}</button>
        ))}
      </div>
      <div className="ev-pad ev-list" aria-live="polite" key={`${tab}-${chip}`}>
        {visible.length === 0 ? (
          <p className="ev-empty">Ei tapahtumia. Kokeile toista välilehteä tai tyhjennä haku.</p>
        ) : (
          visible.map((e, i) => <EventCard key={e.id} event={e} index={i} onRsvp={onRsvp} />)
        )}
      </div>
    </div>
  );
}
