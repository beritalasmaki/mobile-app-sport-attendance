import { CalendarIcon, EnvelopeIcon, HomeIcon, UserIcon } from "@heroicons/react/24/outline";

interface Props { unread: number }

export function BottomBar({ unread }: Props) {
  const items = [
    { label: "Aloitussivu", Icon: HomeIcon, active: true },
    { label: "Tapahtumat", Icon: CalendarIcon },
    { label: "Viestit ja laskut", Icon: EnvelopeIcon, count: unread },
    { label: "Omat tiedot", Icon: UserIcon },
  ];
  return (
    <nav className="bar" aria-label="Päävalikko">
      {items.map(({ label, Icon, active, count }) => (
        <a key={label} href="#" className="bar-item" aria-current={active ? "page" : undefined} onClick={(e) => e.preventDefault()}>
          <span className="bar-icon">
            <Icon className="icon" aria-hidden="true" />
            {count ? <span className="badge" aria-label={`${count} lukematonta`}>{count}</span> : null}
          </span>
          <span className="bar-label">{label}</span>
        </a>
      ))}
    </nav>
  );
}
