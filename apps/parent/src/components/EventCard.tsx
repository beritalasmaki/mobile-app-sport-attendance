import { CheckCircleIcon, ClockIcon, MapPinIcon, UsersIcon, XCircleIcon } from "@heroicons/react/24/outline";
import { dateTile, formatEventTime, type EventItem, type Rsvp } from "@club-coach/shared";

const OPTIONS: { value: Rsvp; label: string; Icon: typeof XCircleIcon }[] = [
  { value: "no", label: "En osallistu", Icon: XCircleIcon },
  { value: "going", label: "Osallistun", Icon: CheckCircleIcon },
];
const TYPE_LABEL = { training: "Harjoitus", match: "Ottelu" } as const;

interface Props { event: EventItem; index: number; onRsvp: (id: string, value: Rsvp) => void }

/** Event card from the Figma kit "Tapahtumakortti": date tile, type, title, team, time, place, participants, two-way sign-up. */
export function EventCard({ event, index, onRsvp }: Props) {
  const { weekday, day } = dateTile(event.start);
  const going = event.going + (event.rsvp === "going" ? 1 : 0);
  return (
    <article className="card event-item" aria-label={event.title} style={{ ["--i" as string]: index }}>
      <div className="ei-top">
        <div className="ei-date" aria-hidden="true">
          <span className="ei-weekday">{weekday}</span>
          <span className="ei-day">{day}</span>
        </div>
        <div className="ei-details">
          <span className="type-dot"><i className={`dot dot--${event.type}`} aria-hidden="true" />{TYPE_LABEL[event.type]}</span>
          <h3 className="ei-title">{event.title}</h3>
          <p className="ei-team">{event.team}</p>
        </div>
      </div>
      <p className="ei-line"><ClockIcon className="icon icon--sm" aria-hidden="true" /><span className="ellipsis">{formatEventTime(event.start, event.end)}</span></p>
      <p className="ei-line"><MapPinIcon className="icon icon--sm" aria-hidden="true" /><span className="ellipsis">{event.place}</span></p>
      <p className="ei-line"><UsersIcon className="icon icon--sm" aria-hidden="true" /><span className="ellipsis"><b key={going} className="bump">{going}</b>/{event.capacity} osallistuu</span></p>
      <div className="rsvp" role="radiogroup" aria-label="Ilmoittautuminen" data-value={event.rsvp ?? "none"}>
        <span className="rsvp-thumb" aria-hidden="true" />
        {OPTIONS.map(({ value, label, Icon }) => (
          <button key={value} type="button" role="radio" aria-checked={event.rsvp === value} className="rsvp-opt" onClick={() => onRsvp(event.id, value)}>
            <Icon key={event.rsvp === value ? "on" : "off"} className={`icon icon--sm${event.rsvp === value ? " pop" : ""}`} aria-hidden="true" />
            <span>{label}</span>
          </button>
        ))}
      </div>
    </article>
  );
}
