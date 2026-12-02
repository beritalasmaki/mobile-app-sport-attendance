import { CalendarDaysIcon, ClockIcon, MapPinIcon, ArrowRightIcon } from "@heroicons/react/24/outline";
import { formatEventTime, relativeDay, type ClubEvent } from "@club-coach/shared";

export function NextEventCard({ event, now, onOpen }: { event: ClubEvent; now: Date; onOpen: () => void }) {
  return (
    <div className="row row--event">
      <article className="card event-card" aria-labelledby="next-event-title">
        <header className="event-head">
          <CalendarDaysIcon className="icon icon--accent" aria-hidden="true" />
          <span className="event-kicker">Seuraava tapahtuma</span>
          <span className="event-day">{relativeDay(event.start, now)}</span>
        </header>
        <div className="event-body">
          <div className="event-info">
            <h2 id="next-event-title" className="event-title">{event.title}</h2>
            <p className="event-line"><ClockIcon className="icon" aria-hidden="true" /><span className="ellipsis">{formatEventTime(event.start, event.end)}</span></p>
            <p className="event-line"><MapPinIcon className="icon" aria-hidden="true" /><span className="ellipsis">{event.place}</span></p>
          </div>
          <button type="button" className="btn" onClick={onOpen}>
            Avaa <ArrowRightIcon className="icon" aria-hidden="true" />
          </button>
        </div>
      </article>
    </div>
  );
}
