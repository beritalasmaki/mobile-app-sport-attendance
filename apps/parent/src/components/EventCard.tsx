import { CheckCircleIcon, ClockIcon, MapPinIcon, QuestionMarkCircleIcon, UsersIcon, XCircleIcon } from "@heroicons/react/24/outline";
import { dateTile, formatEventTime, type EventItem, type Rsvp } from "@club-coach/shared";

const OPTIONS: { value: Rsvp; label: string; Icon: typeof XCircleIcon }[] = [
  { value: "no", label: "En osallistu", Icon: XCircleIcon },
  { value: "maybe", label: "Ehkä", Icon: QuestionMarkCircleIcon },
  { value: "going", label: "Osallistun", Icon: CheckCircleIcon },
];
const TYPE_LABEL = { training: "Harjoitus", match: "Ottelu" } as const;

interface Props { event: EventItem; onRsvp: (id: string, value: Rsvp) => void }

/** Event card from the Figma kit "Tapahtumakortti": date tile, type, title, team, time, place, participants, sign-up. */
export function EventCard({ event, onRsvp }: Props) {
  const { weekday, day } = dateTile(event.start);
  const going = event.going + (event.rsvp === "going" ? 1 : 0);
  return (
    <article className="card event-item" aria-label={event.title}>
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
      <p className="ei-line"><UsersIcon className="icon icon--sm" aria-hidden="true" /><span className="ellipsis">{going}/{event.capacity} osallistuu</span></p>
      <div className="rsvp" role="radiogroup" aria-label="Ilmoittautuminen">
        {OPTIONS.map(({ value, label, Icon }) => (
          <button key={value} type="button" role="radio" aria-checked={event.rsvp === value} className="rsvp-opt" onClick={() => onRsvp(event.id, value)}>
            <Icon className="icon icon--sm" aria-hidden="true" />
            <span>{label}</span>
          </button>
        ))}
      </div>
    </article>
  );
}
