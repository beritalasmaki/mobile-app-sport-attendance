import { useEffect, useRef, useState } from "react";
import { ArrowDownTrayIcon, ArrowLeftIcon, ArrowTopRightOnSquareIcon, CheckCircleIcon, ClipboardDocumentIcon, ClockIcon, MapPinIcon, PaperAirplaneIcon, PaperClipIcon, XCircleIcon, MinusCircleIcon } from "@heroicons/react/24/outline";
import { dateTile, formatEventTime, type EventItem, type Rsvp } from "@club-coach/shared";
import { useSlider } from "../useSlider";
import { Avatar } from "./Selector";
import { RsvpToggle } from "./RsvpToggle";

export type DetailTab = "info" | "people" | "messages";
const TABS: { id: DetailTab; label: string }[] = [
  { id: "info", label: "Tiedot" },
  { id: "people", label: "Osallistujat" },
  { id: "messages", label: "Viestit" },
];

/** Fictional participants, "Sukunimi Etunimi". */
const OTHERS = ["Aaltonen Eino", "Hirvonen Vilma", "Korhonen Oskari", "Laine Sofia", "Mäkelä Onni", "Nieminen Aada", "Salmi Elias", "Virtanen Lilja"];
const MESSAGES: { id: number; mine?: boolean; who: string; time: string; text: string }[] = [
  { id: 1, who: "Valmentaja Mikko", time: "16.42", text: "Muistakaa ottaa mukaan säänmukaiset vaatteet ja juomapullo. Kentällä on tänään kosteaa." },
  { id: 2, who: "Hirvonen Vilma", time: "16.55", text: "Onko pukuhuone käytössä ennen harjoituksia?" },
  { id: 3, who: "Valmentaja Mikko", time: "17.03", text: "On, pukuhuone 3 avataan klo 17.00. Nähdään kentällä!" },
];

interface Props { event: EventItem; childName: string; onBack: () => void; onRsvp: (id: string, value: Rsvp) => void; initialTab?: DetailTab; onFullScreen: (full: boolean) => void }

/** Tapahtuman tiedot: compact header with tabs fixed below it; RSVP on Tiedot, messages fill the screen. */
export function EventDetailScreen({ event, childName, onBack, onRsvp, initialTab = "info", onFullScreen }: Props) {
  const [tab, setTab] = useState<DetailTab>(initialTab);
  const [thread, setThread] = useState(MESSAGES);
  const [draft, setDraft] = useState("");
  const [copied, setCopied] = useState(false);
  const tabsRef = useSlider<HTMLDivElement>('[aria-selected="true"]', tab);
  const threadRef = useRef<HTMLDivElement>(null);
  const { weekday, day } = dateTile(event.start);
  const going = event.going + (event.rsvp === "going" ? 1 : 0);

  useEffect(() => { onFullScreen(tab === "messages"); return () => onFullScreen(false); }, [tab, onFullScreen]);
  useEffect(() => { if (tab === "messages") threadRef.current?.scrollTo({ top: threadRef.current.scrollHeight }); }, [tab, thread]);

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setThread((t) => [...t, { id: t.length + 1, mine: true, who: "Sinä", time: "nyt", text }]);
    setDraft("");
  };

  const Status = event.rsvp === "going" ? CheckCircleIcon : event.rsvp === "no" ? XCircleIcon : MinusCircleIcon;
  const statusText = event.rsvp === "going" ? "Osallistut" : event.rsvp === "no" ? "Et osallistu" : "Ei vastattu";

  return (
    <div className="ed">
      <header className="ed-head">
        <button type="button" className="icon-btn" aria-label="Takaisin" onClick={onBack}><ArrowLeftIcon className="icon" aria-hidden="true" /></button>
        <div className="ei-date ei-date--sm" aria-hidden="true">
          <span className="ei-weekday">{weekday}</span>
          <span className="ei-day">{day}</span>
        </div>
        <div className="ed-titles">
          <h1 className="ed-title">{event.title}</h1>
          <p className="ei-team">{event.team}</p>
          <span className="status" data-rsvp={event.rsvp ?? "none"}><Status className="icon icon--sm" aria-hidden="true" />{statusText}</span>
        </div>
      </header>
      <div className="ev-pad">
        <div className="tabs" role="tablist" aria-label="Tapahtuman osiot" ref={tabsRef}>
          {TABS.map((t) => (
            <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} className="tab" onClick={() => setTab(t.id)}><span>{t.label}</span></button>
          ))}
        </div>
      </div>

      {tab === "info" && (
        <div className="ed-body" key="info">
          <RsvpToggle event={event} onRsvp={onRsvp} />
          <p className="ed-line"><ClockIcon className="icon" aria-hidden="true" /><b>{formatEventTime(event.start, event.end)}</b></p>
          <div className="ed-line">
            <MapPinIcon className="icon" aria-hidden="true" />
            <b className="ed-address">{event.place}</b>
            <button type="button" className="chip" onClick={() => { setCopied(true); window.setTimeout(() => setCopied(false), 1800); }}>
              <ClipboardDocumentIcon className="icon icon--sm" aria-hidden="true" />{copied ? "Kopioitu" : "Kopioi"}
            </button>
          </div>
          <p className="ed-text">Tervetuloa harjoituksiin! Käymme läpi viime viikon pelitilanteet videolta ja harjoittelemme sen jälkeen syöttöpelaamista pienpeleissä. Ohjelma ja lisätiedot: <a href="#" onClick={(e) => e.preventDefault()}>seuran harjoitussivu</a>. Mukaan juomapullo ja säänmukaiset varusteet.</p>
          <a href="#" className="card ed-attach" onClick={(e) => e.preventDefault()}>
            <PaperClipIcon className="icon" aria-hidden="true" />
            <span className="selector-text"><span className="selector-title selector-title--sm">Harjoitusohjelma.pdf</span><span className="selector-sub">PDF · 240 kt</span></span>
            <ArrowDownTrayIcon className="icon" aria-hidden="true" />
          </a>
          <a href="#" className="card ed-map" aria-label="Avaa sijainti Google Mapsissa" onClick={(e) => e.preventDefault()}>
            <span className="ed-map-art" aria-hidden="true"><MapPinIcon className="icon" /></span>
            <span className="ed-map-link">Avaa Google Mapsissa <ArrowTopRightOnSquareIcon className="icon icon--sm" aria-hidden="true" /></span>
          </a>
        </div>
      )}

      {tab === "people" && (
        <div className="ed-body" key="people">
          <p className="ed-count"><b>{going}</b>/{event.capacity} osallistuu</p>
          <ul className="people">
            {event.rsvp === "going" && <li className="person-row"><Avatar /><span>Jokiperä {childName}</span><span className="you">Sinun lapsesi</span></li>}
            {OTHERS.slice(0, event.going).map((n) => <li key={n} className="person-row"><Avatar /><span>{n}</span></li>)}
          </ul>
        </div>
      )}

      {tab === "messages" && (
        <div className="ed-chat" key="messages">
          <div className="thread" ref={threadRef} role="log" aria-label="Tapahtuman viestit">
            {thread.map((m) => (
              <div key={m.id} className={m.mine ? "msg msg--me" : "msg"}>
                <span className="msg-meta">{m.who} · {m.time}</span>
                <p>{m.text}</p>
              </div>
            ))}
          </div>
          <form className="composer" onSubmit={send}>
            <label className="search">
              <span className="sr-only">Kirjoita viesti</span>
              <input type="text" placeholder="Kirjoita viesti" value={draft} onChange={(e) => setDraft(e.target.value)} />
            </label>
            <button type="submit" className="icon-btn icon-btn--fill" aria-label="Lähetä viesti"><PaperAirplaneIcon className="icon" aria-hidden="true" /></button>
          </form>
        </div>
      )}
    </div>
  );
}
