import { useEffect, useRef, useState } from "react";
import { ArrowRightIcon, ArrowLeftIcon, ArrowTopRightOnSquareIcon, CheckCircleIcon, DocumentDuplicateIcon, DocumentIcon, ClockIcon, MapPinIcon, PaperAirplaneIcon, XCircleIcon, MinusCircleIcon, QuestionMarkCircleIcon, DocumentTextIcon, UserGroupIcon, ChatBubbleLeftRightIcon } from "@heroicons/react/24/solid";
import { CheckCircleIcon as CheckSolid, XCircleIcon as XSolid, QuestionMarkCircleIcon as QuestionSolid } from "@heroicons/react/24/solid";
import { dateTile, formatEventTime, type EventItem, type Rsvp } from "@club-coach/shared";
import { Avatar } from "./Selector";
import { RsvpToggle } from "./RsvpToggle";

export type DetailTab = "info" | "people" | "messages";
const TABS: { id: DetailTab; label: string; Icon: typeof DocumentTextIcon }[] = [
  { id: "info", label: "Tiedot", Icon: DocumentTextIcon },
  { id: "people", label: "Osallistujat", Icon: UserGroupIcon },
  { id: "messages", label: "Viestit", Icon: ChatBubbleLeftRightIcon },
];

/** Fictional participants, "Sukunimi Etunimi"; the last ones have declined or not answered yet. */
const PLAYERS: { name: string; state: "going" | "no" | "none" }[] = [
  { name: "Kivinen Leo", state: "going" }, { name: "Aaltonen Eino", state: "going" }, { name: "Hirvonen Vilma", state: "going" }, { name: "Korhonen Oskari", state: "going" },
  { name: "Laine Sofia", state: "going" }, { name: "Mäkelä Onni", state: "going" }, { name: "Nieminen Aada", state: "going" }, { name: "Salmi Elias", state: "going" },
  { name: "Virtanen Antero-Santeri", state: "no" }, { name: "Heikkilä Aino", state: "no" }, { name: "Lehto Veeti", state: "none" },
];
const GROUPS = [
  { state: "going" as const, label: "Osallistuu", Icon: CheckSolid },
  { state: "no" as const, label: "Ei osallistu", Icon: XSolid },
  { state: "none" as const, label: "Ei vastattu", Icon: QuestionSolid },
];
const COACHES = [{ name: "Korhonen Mika", role: "Valmentaja" }];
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
    const threadRef = useRef<HTMLDivElement>(null);
  const { weekday, day } = dateTile(event.start);
  const started = new Date(new Date(event.start).getTime() - 86400000);
  const startedLabel = `${dateTile(started.toISOString()).weekday} ${started.getDate()}.${started.getMonth() + 1}.`;
  const players: { name: string; state: "going" | "no" | "none"; you?: boolean }[] = [{ name: `Jokiperä ${childName}`, state: event.rsvp ?? "none", you: true }, ...PLAYERS];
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
      <div className={`ed-card ed-card--${tab}`}>
        <div className="ed-tabs" role="tablist" aria-label="Tapahtuman osiot">
          {TABS.map((t) => (
            <button key={t.id} type="button" role="tab" aria-selected={tab === t.id} className="ed-tab" onClick={() => setTab(t.id)}><t.Icon className="icon" aria-hidden="true" />{t.label}</button>
          ))}
        </div>
      {tab === "info" && (
        <div className="ed-panel" key="info">
          <RsvpToggle event={event} onRsvp={onRsvp} />
          <div className="ed-info">
            <p className="ed-line"><ClockIcon className="icon" aria-hidden="true" /><b>{formatEventTime(event.start, event.end)}</b></p>
            <div className="ed-line">
              <MapPinIcon className="icon" aria-hidden="true" />
              <b className="ed-address">{event.place}</b>
              <button type="button" className="chip" onClick={() => { setCopied(true); window.setTimeout(() => setCopied(false), 1800); }}>
                <DocumentDuplicateIcon className="icon icon--sm" aria-hidden="true" />{copied ? "Kopioitu" : "Kopioi"}
              </button>
            </div>
            <h2 className="ed-label">Tapahtuman kuvaus</h2>
            <p className="ed-text">Tervetuloa harjoituksiin! Käymme läpi viime viikon pelitilanteet videolta ja harjoittelemme sen jälkeen syöttöpelaamista pienpeleissä. Ohjelma ja lisätiedot: <a href="#" onClick={(e) => e.preventDefault()}>seuran harjoitussivu</a>. Mukaan juomapullo ja säänmukaiset varusteet.</p>
            <a href="#" className="card ed-attach" onClick={(e) => e.preventDefault()}>
              <DocumentIcon className="icon" aria-hidden="true" />
              <span className="selector-text"><span className="selector-title selector-title--sm">Harjoitusohjelma.pdf</span><span className="selector-sub">PDF · 240 kt</span></span>
              <ArrowRightIcon className="icon" aria-hidden="true" />
            </a>
          </div>
          <a href="#" className="card ed-map" aria-label="Avaa sijainti Google Mapsissa" onClick={(e) => e.preventDefault()}>
            <span className="ed-map-art" aria-hidden="true"><MapPinIcon className="icon" /></span>
            <span className="ed-map-link">Avaa Google Mapsissa <ArrowTopRightOnSquareIcon className="icon icon--sm" aria-hidden="true" /></span>
          </a>
        </div>
      )}

      {tab === "people" && (
        <div className="ed-panel" key="people">
          <p className="ed-note">Tapahtumaan kutsutut pelaajat ja valmennus.</p>
          <h2 className="ed-group">Pelaajat ({players.length})</h2>
          {GROUPS.map(({ state, label, Icon }) => {
            const rows = players.filter((p) => p.state === state);
            return rows.length === 0 ? null : (
              <section key={state} aria-label={label}>
                <p className={`ed-sub ed-sub--${state === "going" ? "yes" : state === "no" ? "no" : "none"}`}><Icon className="icon" aria-hidden="true" />{label} ({rows.length})</p>
                <ul className="people">
                  {rows.map((p) => <li key={p.name} className="person-row"><Avatar /><span className="person-text"><b>{p.name}</b><i>Pelaaja</i></span><Status2 state={p.state} /></li>)}
                </ul>
              </section>
            );
          })}
          <h2 className="ed-group">Valmentajat</h2>
          <ul className="people">
            {COACHES.map((c) => <li key={c.name} className="person-row"><Avatar /><span className="person-text"><b>{c.name}</b><i>{c.role}</i></span><Status2 state="going" /></li>)}
          </ul>
        </div>
      )}

      {tab === "messages" && (
        <div className="ed-panel ed-panel--chat" key="messages">
          <div className="thread" ref={threadRef} role="log" aria-label="Tapahtuman viestit">
            <p className="thread-date">Keskustelu alkoi {startedLabel}</p>
            {thread.map((m) => (
              <div key={m.id} className={m.mine ? "msg msg--me" : "msg"}>
                <span className="msg-meta">{m.who} · {m.time}</span>
                <p>{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      )}
      </div>
      {tab === "messages" && (
        <form className="composer" onSubmit={send}>
          <label className="search">
            <span className="sr-only">Kirjoita viesti</span>
            <input type="text" placeholder="Kirjoita viesti" value={draft} onChange={(e) => setDraft(e.target.value)} />
          </label>
          <button type="submit" className="icon-btn icon-btn--fill" aria-label="Lähetä viesti"><PaperAirplaneIcon className="icon" aria-hidden="true" /></button>
        </form>
      )}
    </div>
  );
}

function Status2({ state }: { state: "going" | "no" | "none" }) {
  const Icon = state === "going" ? CheckSolid : state === "no" ? XSolid : QuestionSolid;
  const label = state === "going" ? "Osallistuu" : state === "no" ? "Ei osallistu" : "Ei vastattu";
  return <Icon className={`icon icon--${state === "going" ? "yes" : state === "no" ? "no" : "none"}`} role="img" aria-label={label} />;
}
