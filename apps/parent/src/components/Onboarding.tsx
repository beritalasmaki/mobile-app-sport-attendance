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
        <defs>
          <linearGradient id="sg-a" gradientUnits="userSpaceOnUse" x1="-90" y1="100" x2="340" y2="190"><stop offset="0" stopOpacity="0" /><stop offset=".55" stopOpacity=".5" /><stop offset="1" stopOpacity=".95" /></linearGradient>
          <mask id="mk-a" maskUnits="userSpaceOnUse" x="-200" y="-100" width="800" height="1000"><path className="reveal" pathLength={1} d="M-90 100 C60 40 160 270 340 190" fill="none" stroke="#fff" strokeWidth="60" strokeLinecap="round" style={{ animationDuration: "19s", animationDelay: "-3s" }} /></mask>
          <linearGradient id="sg-b" gradientUnits="userSpaceOnUse" x1="30" y1="400" x2="470" y2="500"><stop offset="0" stopOpacity="0" /><stop offset=".55" stopOpacity=".5" /><stop offset="1" stopOpacity=".95" /></linearGradient>
          <mask id="mk-b" maskUnits="userSpaceOnUse" x="-200" y="-100" width="800" height="1000"><path className="reveal" pathLength={1} d="M30 400 C150 330 240 570 470 500" fill="none" stroke="#fff" strokeWidth="60" strokeLinecap="round" style={{ animationDuration: "23s", animationDelay: "-12s" }} /></mask>
          <linearGradient id="sg-c" gradientUnits="userSpaceOnUse" x1="-70" y1="650" x2="320" y2="740"><stop offset="0" stopOpacity="0" /><stop offset=".55" stopOpacity=".5" /><stop offset="1" stopOpacity=".95" /></linearGradient>
          <mask id="mk-c" maskUnits="userSpaceOnUse" x="-200" y="-100" width="800" height="1000"><path className="reveal" pathLength={1} d="M-70 650 C90 590 170 800 320 740" fill="none" stroke="#fff" strokeWidth="60" strokeLinecap="round" style={{ animationDuration: "21s", animationDelay: "-7s" }} /></mask>
          <linearGradient id="sg-d" gradientUnits="userSpaceOnUse" x1="200" y1="40" x2="440" y2="90"><stop offset="0" stopOpacity="0" /><stop offset=".55" stopOpacity=".5" /><stop offset="1" stopOpacity=".95" /></linearGradient>
          <mask id="mk-d" maskUnits="userSpaceOnUse" x="-200" y="-100" width="800" height="1000"><path className="reveal" pathLength={1} d="M200 40 C270 5 340 115 440 90" fill="none" stroke="#fff" strokeWidth="60" strokeLinecap="round" style={{ animationDuration: "17s", animationDelay: "-10s" }} /></mask>
          </defs>
        <g className="streak" style={{ animationDuration: "19s", animationDelay: "-3s" }}><g mask="url(#mk-a)"><path fill="url(#sg-a)" d="M-90.0 100.0 L-82.0 97.1 L-74.1 94.7 L-66.3 92.9 L-58.5 91.6 L-50.9 90.7 L-43.3 90.3 L-35.8 90.4 L-28.4 90.8 L-21.1 91.7 L-13.8 92.9 L-6.6 94.5 L0.6 96.4 L7.7 98.6 L14.8 101.1 L21.8 103.8 L28.8 106.8 L35.8 110.1 L42.8 113.5 L49.7 117.1 L56.7 120.9 L63.6 124.8 L70.5 128.9 L77.5 133.0 L84.4 137.2 L91.4 141.5 L98.4 145.9 L105.4 150.2 L112.5 154.6 L119.6 158.9 L126.7 163.2 L133.9 167.4 L141.2 171.5 L148.5 175.5 L155.8 179.4 L163.2 183.2 L170.7 186.8 L178.3 190.1 L186.0 193.3 L193.7 196.3 L201.5 198.9 L209.4 201.3 L217.4 203.4 L225.5 205.2 L233.7 206.6 L242.0 207.7 L250.4 208.4 L258.8 208.7 L267.4 208.5 L276.1 208.0 L284.9 206.9 L293.8 205.4 L302.8 203.4 L311.9 200.9 L321.1 197.8 L330.5 194.2 L340.0 190.0 L340.0 190.0 L330.4 193.8 L320.9 197.0 L311.6 199.7 L302.4 201.8 L293.4 203.5 L284.6 204.6 L275.9 205.3 L267.3 205.6 L258.9 205.4 L250.6 204.8 L242.4 203.9 L234.4 202.6 L226.4 201.0 L218.5 199.1 L210.7 196.9 L203.0 194.4 L195.4 191.6 L187.8 188.7 L180.4 185.5 L172.9 182.1 L165.5 178.5 L158.2 174.8 L150.9 171.0 L143.7 167.0 L136.5 163.0 L129.3 158.8 L122.1 154.7 L115.0 150.4 L107.9 146.2 L100.8 142.0 L93.7 137.8 L86.6 133.6 L79.6 129.5 L72.5 125.5 L65.4 121.6 L58.3 117.8 L51.2 114.2 L44.1 110.7 L37.0 107.4 L29.9 104.4 L22.7 101.5 L15.5 98.9 L8.3 96.6 L1.1 94.6 L-6.2 92.9 L-13.6 91.5 L-20.9 90.4 L-28.4 89.8 L-35.8 89.5 L-43.4 89.6 L-50.9 90.2 L-58.6 91.2 L-66.3 92.6 L-74.1 94.6 L-82.0 97.0 L-90.0 100.0Z" /></g></g>
        <g className="streak" style={{ animationDuration: "23s", animationDelay: "-12s" }}><g mask="url(#mk-b)"><path fill="url(#sg-b)" d="M30.0 400.0 L36.4 396.6 L42.8 393.7 L49.1 391.4 L55.4 389.7 L61.6 388.5 L67.8 387.7 L73.9 387.4 L80.1 387.6 L86.2 388.2 L92.3 389.2 L98.4 390.6 L104.5 392.4 L110.6 394.4 L116.7 396.8 L122.8 399.5 L129.0 402.5 L135.2 405.7 L141.4 409.1 L147.7 412.8 L154.1 416.7 L160.5 420.7 L167.0 424.8 L173.5 429.1 L180.2 433.5 L186.9 438.0 L193.7 442.5 L200.6 447.1 L207.6 451.7 L214.8 456.3 L222.0 460.9 L229.4 465.4 L237.0 469.9 L244.6 474.2 L252.4 478.5 L260.4 482.6 L268.5 486.6 L276.7 490.4 L285.1 494.0 L293.7 497.3 L302.5 500.5 L311.5 503.3 L320.6 505.9 L329.9 508.2 L339.4 510.1 L349.1 511.7 L359.0 512.9 L369.2 513.7 L379.5 514.1 L390.0 514.1 L400.7 513.6 L411.7 512.6 L422.9 511.1 L434.3 509.2 L446.0 506.7 L457.9 503.6 L470.0 500.0 L470.0 500.0 L457.8 503.3 L445.8 506.0 L434.1 508.2 L422.7 509.8 L411.5 511.0 L400.6 511.6 L390.0 511.8 L379.5 511.6 L369.3 510.9 L359.4 509.9 L349.6 508.5 L340.1 506.7 L330.7 504.6 L321.6 502.2 L312.6 499.6 L303.8 496.6 L295.2 493.4 L286.8 490.0 L278.5 486.4 L270.3 482.6 L262.3 478.7 L254.5 474.6 L246.7 470.4 L239.1 466.1 L231.7 461.7 L224.3 457.3 L217.0 452.8 L209.9 448.3 L202.8 443.8 L195.8 439.3 L188.9 434.9 L182.1 430.5 L175.4 426.2 L168.7 422.0 L162.1 418.0 L155.6 414.1 L149.1 410.4 L142.7 406.8 L136.3 403.5 L130.0 400.4 L123.7 397.6 L117.4 395.0 L111.1 392.8 L104.9 390.9 L98.7 389.3 L92.5 388.0 L86.3 387.2 L80.1 386.7 L73.9 386.7 L67.7 387.1 L61.5 388.0 L55.3 389.4 L49.0 391.2 L42.7 393.6 L36.4 396.5 L30.0 400.0Z" /></g></g>
        <g className="streak" style={{ animationDuration: "21s", animationDelay: "-7s" }}><g mask="url(#mk-c)"><path fill="url(#sg-c)" d="M-70.0 650.0 L-61.5 647.1 L-53.1 644.7 L-44.9 642.8 L-36.8 641.3 L-28.9 640.3 L-21.1 639.8 L-13.5 639.6 L-5.9 639.9 L1.5 640.5 L8.8 641.5 L16.0 642.8 L23.1 644.4 L30.0 646.3 L36.9 648.5 L43.7 651.0 L50.4 653.6 L57.1 656.5 L63.7 659.6 L70.2 662.9 L76.6 666.3 L83.1 669.9 L89.4 673.6 L95.8 677.5 L102.1 681.4 L108.4 685.3 L114.6 689.4 L120.9 693.4 L127.2 697.5 L133.4 701.6 L139.7 705.6 L146.0 709.6 L152.2 713.6 L158.6 717.4 L164.9 721.2 L171.3 724.9 L177.7 728.4 L184.2 731.7 L190.7 734.9 L197.3 737.9 L203.9 740.6 L210.6 743.2 L217.4 745.4 L224.2 747.4 L231.1 749.1 L238.1 750.5 L245.2 751.6 L252.3 752.3 L259.5 752.6 L266.7 752.5 L274.1 752.1 L281.5 751.2 L289.0 749.9 L296.6 748.1 L304.3 745.9 L312.1 743.2 L320.0 740.0 L320.0 740.0 L311.9 742.7 L304.1 744.9 L296.3 746.7 L288.7 748.0 L281.2 748.8 L273.9 749.2 L266.7 749.3 L259.6 748.9 L252.7 748.2 L245.8 747.2 L239.0 745.9 L232.3 744.3 L225.7 742.4 L219.2 740.2 L212.6 737.8 L206.2 735.2 L199.8 732.3 L193.4 729.3 L187.1 726.1 L180.7 722.8 L174.4 719.3 L168.1 715.7 L161.9 712.0 L155.6 708.2 L149.3 704.3 L143.0 700.4 L136.7 696.5 L130.3 692.5 L124.0 688.5 L117.6 684.6 L111.2 680.7 L104.8 676.9 L98.3 673.1 L91.8 669.5 L85.3 665.9 L78.7 662.5 L72.0 659.3 L65.3 656.2 L58.5 653.3 L51.7 650.6 L44.7 648.1 L37.8 645.9 L30.7 643.9 L23.6 642.2 L16.3 640.8 L9.0 639.7 L1.6 639.0 L-5.9 638.6 L-13.5 638.6 L-21.2 638.9 L-29.0 639.7 L-36.9 640.8 L-45.0 642.4 L-53.2 644.5 L-61.5 647.0 L-70.0 650.0Z" /></g></g>
        <g className="streak" style={{ animationDuration: "17s", animationDelay: "-10s" }}><g mask="url(#mk-d)"><path fill="url(#sg-d)" d="M200.0 40.0 L203.8 38.3 L207.5 36.8 L211.3 35.7 L215.0 34.7 L218.8 34.1 L222.6 33.6 L226.3 33.4 L230.1 33.4 L233.9 33.6 L237.6 34.0 L241.4 34.5 L245.2 35.3 L249.0 36.2 L252.8 37.2 L256.6 38.4 L260.4 39.8 L264.3 41.2 L268.1 42.8 L272.0 44.5 L275.9 46.2 L279.9 48.1 L283.8 50.0 L287.8 52.0 L291.8 54.0 L295.8 56.1 L299.9 58.2 L303.9 60.4 L308.1 62.6 L312.2 64.7 L316.4 66.9 L320.6 69.1 L324.9 71.2 L329.2 73.3 L333.5 75.4 L337.9 77.4 L342.3 79.3 L346.8 81.2 L351.3 83.0 L355.9 84.7 L360.5 86.3 L365.1 87.8 L369.8 89.1 L374.5 90.4 L379.3 91.5 L384.1 92.4 L389.0 93.2 L393.9 93.8 L398.8 94.2 L403.8 94.4 L408.8 94.4 L413.9 94.3 L419.1 93.9 L424.2 93.3 L429.4 92.4 L434.7 91.3 L440.0 90.0 L440.0 90.0 L434.6 91.1 L429.4 91.9 L424.1 92.5 L419.0 92.9 L413.9 93.1 L408.9 93.0 L403.9 92.8 L399.0 92.4 L394.1 91.8 L389.3 91.0 L384.5 90.1 L379.8 89.0 L375.2 87.8 L370.5 86.5 L366.0 85.0 L361.4 83.5 L356.9 81.9 L352.4 80.1 L348.0 78.3 L343.6 76.4 L339.2 74.5 L334.9 72.5 L330.6 70.4 L326.3 68.4 L322.0 66.3 L317.8 64.2 L313.6 62.0 L309.4 59.9 L305.3 57.8 L301.1 55.7 L297.0 53.7 L292.9 51.7 L288.9 49.7 L284.8 47.8 L280.8 46.0 L276.8 44.2 L272.8 42.6 L268.9 41.0 L264.9 39.5 L261.0 38.2 L257.1 37.0 L253.2 35.9 L249.3 34.9 L245.4 34.2 L241.6 33.5 L237.7 33.1 L233.9 32.8 L230.1 32.7 L226.3 32.9 L222.5 33.2 L218.7 33.7 L215.0 34.5 L211.2 35.5 L207.5 36.7 L203.7 38.2 L200.0 40.0Z" /></g></g>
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
