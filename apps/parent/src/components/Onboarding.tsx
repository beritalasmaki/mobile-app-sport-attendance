import { useEffect, useRef, useState } from "react";
import { ArrowRightEndOnRectangleIcon, ArrowRightIcon, SparklesIcon, UserPlusIcon } from "@heroicons/react/24/outline";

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


/** Calm background: soft gradient lives in CSS, these are slow drifting streaks in the club hue. */
function OnbBg() {
  return (
    <div className="onb-bg" aria-hidden="true">
      <svg viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice">
        <defs><linearGradient id="sg-a" gradientUnits="userSpaceOnUse" x1="-90" y1="90" x2="330" y2="230"><stop offset="0" stopOpacity="0"/><stop offset=".55" stopOpacity=".5"/><stop offset="1" stopOpacity=".95"/></linearGradient><linearGradient id="sg-b" gradientUnits="userSpaceOnUse" x1="40" y1="390" x2="470" y2="520"><stop offset="0" stopOpacity="0"/><stop offset=".55" stopOpacity=".5"/><stop offset="1" stopOpacity=".95"/></linearGradient><linearGradient id="sg-c" gradientUnits="userSpaceOnUse" x1="-70" y1="640" x2="310" y2="770"><stop offset="0" stopOpacity="0"/><stop offset=".55" stopOpacity=".5"/><stop offset="1" stopOpacity=".95"/></linearGradient><linearGradient id="sg-d" gradientUnits="userSpaceOnUse" x1="210" y1="30" x2="430" y2="100"><stop offset="0" stopOpacity="0"/><stop offset=".55" stopOpacity=".5"/><stop offset="1" stopOpacity=".95"/></linearGradient></defs>
        <path className="streak" style={{ fill: "url(#sg-a)", animationDuration: "34s", animationDelay: "0s" }} d="M-90 90 Q148 230 330 230 Q152 220 -90 90Z" /><path className="streak" style={{ fill: "url(#sg-b)", animationDuration: "42s", animationDelay: "-11s" }} d="M40 390 Q189 509 470 520 Q191 501 40 390Z" /><path className="streak" style={{ fill: "url(#sg-c)", animationDuration: "38s", animationDelay: "-19s" }} d="M-70 640 Q128 761 310 770 Q132 749 -70 640Z" /><path className="streak" style={{ fill: "url(#sg-d)", animationDuration: "30s", animationDelay: "-6s" }} d="M210 30 Q329 98 430 100 Q331 92 210 30Z" />
      </svg>
    </div>
  );
}

/** Football: outline + centre pentagon + spokes, drawn in currentColor. */
const Ball = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="ball">
    <circle cx="12" cy="12" r="10.6" fill="none" stroke="currentColor" strokeWidth="1.6" />
    <path d="M12 7.4 16.4 10.6 14.7 15.8H9.3L7.6 10.6Z" fill="currentColor" />
    <path d="M12 7.4V1.6M16.4 10.6l5.5-1.8M14.7 15.8l3.4 4.7M9.3 15.8l-3.4 4.7M7.6 10.6 2.1 8.8" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

/** Stepper: small muted balls, one bright ball is passed from slot to slot. */
function BallStepper({ count, step, onPick }: { count: number; step: number; onPick: (i: number) => void }) {
  const prev = useRef(step);
  const dir = step >= prev.current ? 1 : -1;
  useEffect(() => { prev.current = step; }, [step]);
  return (
    <div className="onb-dots" role="tablist" aria-label="Esittelyn vaihe" style={{ "--i": step, "--n": count } as React.CSSProperties}>
      {Array.from({ length: count }, (_, i) => (
        <button key={i} type="button" role="tab" aria-selected={i === step} aria-label={`Vaihe ${i + 1}/${count}`} className="onb-dot" onClick={() => onPick(i)}><Ball /></button>
      ))}
      <span className="onb-ball" aria-hidden="true"><span className="onb-ball-in" key={step} data-dir={dir}><Ball /></span></span>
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
  const [leaving, setLeaving] = useState(false); // slapshot out of the last step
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
        <OnbBg />
        <button type="button" className="onb-skip" onClick={() => setStage("auth")}>Ohita</button>
        <Logo />
      </div>
    );
  }

  if (stage === "auth") {
    return (
      <form className="onb onb-auth" onSubmit={(e) => { e.preventDefault(); onDone(); }}>
        <OnbBg />
        <Logo size="md" />
        <h1>{register ? "Luo tili" : "Kirjaudu sisälle"}</h1>
        <p className="onb-text">{register ? "Rekisteröidy ja liity seuran arkeen." : "Kirjaudu, niin näet lastesi tapahtumat."}</p>
        <label className="field"><span>Sähköposti</span><input type="email" autoComplete="email" placeholder="nimi@example.fi" /></label>
        <label className="field"><span>Salasana</span><input type="password" autoComplete={register ? "new-password" : "current-password"} placeholder="Salasana" /></label>
        <button type="submit" className="btn onb-btn">{register ? <UserPlusIcon className="icon" aria-hidden="true" /> : <ArrowRightEndOnRectangleIcon className="icon" aria-hidden="true" />}{register ? "Rekisteröidy" : "Kirjaudu sisälle"}</button>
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
  const next = () => {
    if (!last) return setStep(step + 1);
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm) return setStage("auth");
    setLeaving(true); // slapshot: wind-up, then the picture flies out; auth enters from the right
    window.setTimeout(() => setStage("auth"), 720);
  };
  return (
    <div className="onb onb-steps" data-leaving={leaving || undefined}>
      <OnbBg />
      <button type="button" className="onb-skip" onClick={() => setStage("auth")}>Ohita</button>
      <div className="onb-slide" key={s.key}>
        {s.Art ? <span className="onb-art" aria-hidden="true" dangerouslySetInnerHTML={{ __html: s.Art }} /> : <Logo markOnly />}
        <h1>{s.title}</h1>
        <p className="onb-text">{s.text}</p>
      </div>
      <BallStepper count={STEPS.length} step={step} onPick={setStep} />
      <button type="button" className="btn onb-btn" onClick={next}>
        {last ? "Aloitetaan" : "Seuraava"}
        {last ? <SparklesIcon className="icon" aria-hidden="true" /> : <ArrowRightIcon className="icon" aria-hidden="true" />}
      </button>
    </div>
  );
}
