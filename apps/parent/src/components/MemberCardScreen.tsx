import { useState } from "react";
import { ArrowLeftIcon, ArrowPathIcon } from "@heroicons/react/24/outline";
import type { Child, Club } from "@club-coach/shared";
import { photoFor } from "./photos";
import { Crest } from "./Selector";
import { PersonShape } from "./Person";

/** Mock QR: three finder squares plus a fixed pseudo-random fill (decorative until the real code exists). */
function QrMock() {
  const n = 21;
  const cells: string[] = [];
  let s = 7;
  const finder = (x: number, y: number) => (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    if (!finder(x, y) && s % 5 < 2) cells.push(`M${x} ${y}h1v1h-1z`);
  }
  const eye = (x: number, y: number) => `M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5zM${x + 2} ${y + 2}h3v3h-3z`;
  return (
    <svg viewBox={`0 0 ${n} ${n}`} className="qr" role="img" aria-label="QR-koodi" shapeRendering="crispEdges">
      <path d={cells.join("")} fill="currentColor" />
      <path d={eye(0, 0) + eye(n - 7, 0) + eye(0, n - 7)} fill="currentColor" fillRule="evenodd" />
    </svg>
  );
}

const PASSES = [{ title: "Jalkapallopassi 2026" }, { title: "Vakuutusturva" }];

interface Props { child: Child; club: Club; onBack: () => void }

/** Jäsenkortit: the member card as a physical card that floats and flips. QR side first (used at the door), photo side on the back. */
export function MemberCardScreen({ child, club, onBack }: Props) {
  const photo = photoFor(club.theme);
  const [flipped, setFlipped] = useState(false);
  const name = `${child.firstName} ${child.lastName}`;
  return (
    <div className="events cards-screen">
      <header className="ev-header">
        <div className="ev-titles">
          <h1>Jäsenkortit</h1>
          <p>Näytä korttisi ovella tai kentällä</p>
        </div>
        <button type="button" className="icon-btn" aria-label="Takaisin" onClick={onBack}><ArrowLeftIcon className="icon" aria-hidden="true" /></button>
      </header>
      <div className="mcard-stage">
        <button type="button" className="mcard" aria-pressed={flipped} aria-label={flipped ? "Näytä QR-puoli" : "Näytä kuvapuoli"} onClick={() => setFlipped((f) => !f)}>
          <span className="mcard-float">
            <span className="mcard-flip" data-flipped={flipped || undefined}>
              <span className="mcard-face mcard-front">
                <span className="mcard-slot" aria-hidden="true" />
                <span className="mcard-brand"><Crest club={club} /><span><b>{club.name}</b><i>{club.team}</i></span></span>
                <span className="mcard-band">Jäsenkortti</span>
                <span className="qr-wrap"><QrMock /></span>
                <span className="mcard-meta">
                  <span><i>Jäsen</i><b>{name}</b></span>
                  <span><i>Jäsennumero</i><b>CC-2017-0142</b></span>
                </span>
              </span>
              <span className="mcard-face mcard-back">
                <span className="mcard-slot" aria-hidden="true" />
                <span className="mcard-brand mcard-brand--on-dark"><Crest club={club} /><span><b>{club.name}</b><i>{club.team}</i></span></span>
                <span className="mcard-photo">{photo ? <img src={photo.url} alt="" /> : <svg viewBox="0 0 243 208" aria-hidden="true"><PersonShape /></svg>}</span>
                <span className="mcard-name">{name}</span>
                <span className="mcard-team">Pelaaja</span>
                <span className="mcard-valid"><i>Voimassa</i><b>31.12.2026</b></span>
              </span>
            </span>
          </span>
          <span className="mcard-shadow" aria-hidden="true" />
        </button>
        <p className="mcard-hint"><ArrowPathIcon className="icon" aria-hidden="true" />Napauta korttia kääntääksesi</p>
      </div>
      <div className="passes">
        {PASSES.map((p) => (
          <article key={p.title} className="card pass">
            <span className="pass-kicker">76 päivää</span>
            <h2 className="pass-title">{p.title}</h2>
            <p className="pass-valid">Voimassa 16.2.2027 asti</p>
          </article>
        ))}
      </div>
    </div>
  );
}

