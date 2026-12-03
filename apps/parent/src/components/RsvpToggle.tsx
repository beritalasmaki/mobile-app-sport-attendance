import { CheckCircleIcon, XCircleIcon } from "@heroicons/react/24/outline";
import type { EventItem, Rsvp } from "@club-coach/shared";

const OPTIONS: { value: Rsvp; label: string; Icon: typeof XCircleIcon }[] = [
  { value: "no", label: "En osallistu", Icon: XCircleIcon },
  { value: "going", label: "Osallistun", Icon: CheckCircleIcon },
];

/** Two-way sign-up (Figma kit "Ilmoittautumisvalinta"). */
export function RsvpToggle({ event, onRsvp }: { event: EventItem; onRsvp: (id: string, value: Rsvp) => void }) {
  return (
    <div className="rsvp" role="radiogroup" aria-label="Ilmoittautuminen" data-value={event.rsvp ?? "none"}>
      <span className="rsvp-thumb" aria-hidden="true" />
      {OPTIONS.map(({ value, label, Icon }) => (
        <button key={value} type="button" role="radio" aria-checked={event.rsvp === value} className="rsvp-opt" onClick={() => onRsvp(event.id, value)}>
          <Icon key={event.rsvp === value ? "on" : "off"} className={`icon icon--sm${event.rsvp === value ? " pop" : ""}`} aria-hidden="true" />
          <span>{label}</span>
        </button>
      ))}
    </div>
  );
}
