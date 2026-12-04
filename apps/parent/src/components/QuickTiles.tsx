import { CalendarIcon, GiftIcon, IdentificationIcon, StarIcon } from "@heroicons/react/24/solid";

const TILES = [
  { label: "Jäsenkortit", Icon: IdentificationIcon },
  { label: "Ilmoittautumiset", Icon: CalendarIcon },
  { label: "Saavutukset", Icon: StarIcon },
  { label: "Edut", Icon: GiftIcon },
];

export function QuickTiles({ onOpen, onCards }: { onOpen: () => void; onCards: () => void }) {
  return (
    <nav className="row row--tiles" aria-label="Pikavalinnat">
      <div className="tiles">
        {TILES.map(({ label, Icon }) => (
          <a key={label} href="#" className="card tile" onClick={(e) => { e.preventDefault(); if (label === "Ilmoittautumiset") onOpen(); if (label === "Jäsenkortit") onCards(); }}>
            <Icon className="icon" aria-hidden="true" />
            <span className="tile-label">{label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
