import { CalendarIcon, EnvelopeIcon, UserIcon } from "@heroicons/react/24/solid";
import { HomeBallIcon } from "./HomeBallIcon";
import type { ComponentType, SVGProps } from "react";
import type { Route } from "../routes";
import { useSlider } from "../useSlider";

interface Props { unread: number; route: Route; onNavigate: (r: Route) => void }

export function BottomBar({ unread, route, onNavigate }: Props) {
  const items: { label: string; Icon: ComponentType<SVGProps<SVGSVGElement>>; target?: Route; count?: number }[] = [
    { label: "Koti", Icon: HomeBallIcon, target: "home" },
    { label: "Tapahtumat", Icon: CalendarIcon, target: "events" },
    { label: "Viestit", Icon: EnvelopeIcon, count: unread },
    { label: "Omat tiedot", Icon: UserIcon },
  ];
  const ref = useSlider<HTMLElement>('[aria-current="page"]', route);
  return (
    <nav className="bar" aria-label="Päävalikko" ref={ref}>
      {items.map(({ label, Icon, target, count }) => (
        <a
          key={label}
          href={target ? `#/${target}` : "#"}
          className="bar-item"
          aria-current={target === route ? "page" : undefined}
          onClick={(e) => { e.preventDefault(); if (target) onNavigate(target); }}
        >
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
