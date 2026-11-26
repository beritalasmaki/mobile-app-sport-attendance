import { CalendarDaysIcon, ClockIcon, MapPinIcon, ArrowRightIcon } from "@heroicons/react/24/outline";
import { formatEventTime, relativeDay, type ClubEvent } from "@club-coach/shared";

export function NextEventCard({ event, now }: { event: ClubEvent; now: Date }) {
  return (
    <article className="card event-card" aria-labelledby="next-event-title">
      <header className="event-head">
        <CalendarDaysIcon className="icon icon--accent" aria-hidden="true" />
        <span className="event-kicker">Seuraava tapahtuma</span>
        <span className="event-day">{relativeDay(event.start, now)}</span>
      </header>
      <h2 id="next-event-title" className="event-title">{event.title}</h2>
      <div className="event-foot">
        <ul className="event-meta">
          <li><ClockIcon className="icon" aria-hidden="true" /><span>{formatEventTime(event.start, event.end)}</span></li>
          <li><MapPinIcon className="icon" aria-hidden="true" /><span className="ellipsis">{event.place}</span></li>
        </ul>
        <button type="button" className="btn">
          Avaa <ArrowRightIcon className="icon" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
