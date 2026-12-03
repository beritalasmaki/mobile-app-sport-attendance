import { useEffect, useState } from "react";

import eventsArt from "../assets/illustrations/events.svg?raw";
import messagesArt from "../assets/illustrations/messages.svg?raw";
import cardArt from "../assets/illustrations/card.svg?raw";
import markSvg from "../assets/logo/club-coach-mark.svg?raw";
import logoSvg from "../assets/logo/club-coach-logo.svg?raw";

/** Club Coach logo. lg = full lockup (mark + outlined wordmark), md = mark + live text (sign-in header), markOnly = mark alone. Colour follows `color` (currentColor). */
export function Logo({ size = "lg", markOnly = false }: { size?: "lg" | "md"; markOnly?: boolean }) {
  const full = size === "lg" && !markOnly;
  return (
    <div className={`logo logo--${size}`} role="img" aria-label="Club Coach">
      <span className="logo-mark" aria-hidden="true" dangerouslySetInnerHTML={{ __html: full ? logoSvg : markSvg }} />
      {size === "md" && !markOnly && <span className="logo-word" aria-hidden="true">Club Coach</span>}
    </div>
  );
}

const GoogleG = () => (
  <svg className="google-g" viewBox="0 0 48 48" aria-hidden="true">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
    <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
  </svg>
);

const STEPS = [
  { key: "welcome", title: "Tervetuloa Club Coach", text: "Seuran arki, yhdessä paikassa.", Art: null },
  { key: "events", title: "Kaikki tapahtumat yhdessä paikassa", text: "Näet harjoitukset ja ottelut ja ilmoittaudut yhdellä napautuksella.", Art: eventsArt },
  { key: "messages", title: "Viestit ja laskut helposti", text: "Valmentajan viestit ja laskut samassa paikassa, ei hukkuvia ketjuja.", Art: messagesArt },
  { key: "card", title: "Jäsenkortti aina mukana", text: "Näytä QR-koodi ovella tai kentällä.", Art: cardArt },
] as const;

type Stage = "intro" | "steps" | "auth";

/** Intro (logo, push, fade) -> welcome and steps with dot stepper -> sign in / register. Skip goes straight to sign in. */
export function Onboarding({ onDone }: { onDone: () => void }) {
  const [stage, setStage] = useState<Stage>("intro");
  const [phase, setPhase] = useState<0 | 1 | 2>(0); // 0 logo in, 1 push, 2 fade out
  const [step, setStep] = useState(0);
  const [register, setRegister] = useState(false);

  useEffect(() => {
    if (stage !== "intro") return;
    const t1 = window.setTimeout(() => setPhase(1), 1100);
    const t2 = window.setTimeout(() => setPhase(2), 1900);
    const t3 = window.setTimeout(() => setStage("steps"), 2500);
    return () => [t1, t2, t3].forEach(window.clearTimeout);
  }, [stage]);

  if (stage === "intro") {
    return (
      <div className="onb onb-intro" data-phase={phase}>
        <button type="button" className="onb-skip" onClick={() => setStage("auth")}>Ohita</button>
        <Logo />
      </div>
    );
  }

  if (stage === "auth") {
    return (
      <form className="onb onb-auth" onSubmit={(e) => { e.preventDefault(); onDone(); }}>
        <Logo size="md" />
        <h1>{register ? "Luo tili" : "Kirjaudu sisälle"}</h1>
        <p className="onb-text">{register ? "Rekisteröidy ja liity seuran arkeen." : "Kirjaudu, niin näet lastesi tapahtumat."}</p>
        <label className="field"><span>Sähköposti</span><input type="email" autoComplete="email" placeholder="nimi@example.fi" /></label>
        <label className="field"><span>Salasana</span><input type="password" autoComplete={register ? "new-password" : "current-password"} placeholder="Salasana" /></label>
        <button type="submit" className="btn onb-btn">{register ? "Rekisteröidy" : "Kirjaudu sisälle"}</button>
        <div className="onb-or" aria-hidden="true"><span>tai</span></div>
        <button type="button" className="btn btn--secondary onb-btn" onClick={onDone}><GoogleG />Jatka Googlella</button>
        <button type="button" className="onb-link" onClick={() => setRegister((r) => !r)}>
          {register ? "Onko sinulla jo tili? Kirjaudu sisälle" : "Ei vielä tiliä? Rekisteröidy"}
        </button>
      </form>
    );
  }

  const s = STEPS[step];
  const last = step === STEPS.length - 1;
  return (
    <div className="onb onb-steps">
      <button type="button" className="onb-skip" onClick={() => setStage("auth")}>Ohita</button>
      <div className="onb-slide" key={s.key}>
        {s.Art ? <span className="onb-art" aria-hidden="true" dangerouslySetInnerHTML={{ __html: s.Art }} /> : <Logo markOnly />}
        <h1>{s.title}</h1>
        <p className="onb-text">{s.text}</p>
      </div>
      <div className="onb-dots" role="tablist" aria-label="Esittelyn vaihe">
        {STEPS.map((x, i) => (
          <button key={x.key} type="button" role="tab" aria-selected={i === step} aria-label={`Vaihe ${i + 1}/${STEPS.length}`} className="onb-dot" onClick={() => setStep(i)} />
        ))}
      </div>
      <button type="button" className="btn onb-btn" onClick={() => (last ? setStage("auth") : setStep(step + 1))}>{last ? "Aloitetaan" : "Seuraava"}</button>
    </div>
  );
}
