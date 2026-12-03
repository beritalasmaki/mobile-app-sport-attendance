import { useEffect, useId, useRef, useState } from "react";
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
      <span className="logo-mark" aria-hidden="true" dangerouslySetInnerHTML={{ __html: full ? LOGO_FULL : LOGO_MARK }} />
      {size === "md" && !markOnly && <span className="logo-word" aria-hidden="true">Club Coach</span>}
    </div>
  );
}


const STREAKS = [
 {
  "k": "bl0",
  "x1": -50,
  "y1": 430,
  "x2": 300,
  "y2": 792,
  "mid": "M-50 430 C-10 640 110 770 300 792",
  "d": "M-50.0 430.0 L-47.4 443.0 L-44.7 455.9 L-41.8 468.5 L-38.6 480.9 L-35.3 493.1 L-31.8 505.1 L-28.0 516.9 L-24.1 528.5 L-20.0 539.8 L-15.6 551.0 L-11.1 561.9 L-6.3 572.6 L-1.4 583.1 L3.8 593.4 L9.1 603.4 L14.7 613.3 L20.5 622.9 L26.4 632.2 L32.6 641.4 L39.0 650.3 L45.6 658.9 L52.5 667.3 L59.5 675.5 L66.7 683.4 L74.2 691.1 L81.8 698.5 L89.7 705.7 L97.8 712.6 L106.1 719.2 L114.5 725.6 L123.2 731.7 L132.1 737.5 L141.2 743.1 L150.5 748.3 L160.0 753.3 L169.7 758.0 L179.5 762.4 L189.6 766.6 L199.8 770.4 L210.2 774.0 L220.9 777.2 L231.6 780.2 L242.6 782.9 L253.7 785.3 L265.0 787.4 L276.5 789.2 L288.2 790.8 L300.0 792.0 L300.0 792.0 L288.3 790.2 L276.7 788.2 L265.4 785.8 L254.2 783.2 L243.2 780.4 L232.5 777.3 L221.9 773.9 L211.5 770.3 L201.3 766.4 L191.3 762.3 L181.5 758.0 L171.9 753.4 L162.5 748.5 L153.2 743.4 L144.2 738.1 L135.3 732.6 L126.6 726.8 L118.1 720.7 L109.7 714.5 L101.6 708.0 L93.6 701.2 L85.8 694.2 L78.2 687.0 L70.8 679.6 L63.5 671.9 L56.4 663.9 L49.6 655.8 L42.8 647.4 L36.3 638.7 L30.0 629.8 L23.9 620.7 L17.9 611.3 L12.1 601.7 L6.6 591.9 L1.2 581.8 L-4.0 571.5 L-8.9 561.0 L-13.7 550.2 L-18.3 539.2 L-22.7 527.9 L-26.8 516.5 L-30.8 504.8 L-34.5 492.9 L-38.1 480.7 L-41.4 468.4 L-44.5 455.8 L-47.4 443.0 L-50.0 430.0Z",
  "dur": 22,
  "dl": -2.0,
  "fx": -190,
  "fy": 150
 },
 {
  "k": "bl1",
  "x1": -24,
  "y1": 479,
  "x2": 256,
  "y2": 771,
  "mid": "M-39 419 C1 629 121 759 311 781",
  "d": "M-24.4 479.4 L-21.6 489.0 L-18.6 498.5 L-15.6 507.9 L-12.4 517.1 L-9.1 526.2 L-5.6 535.1 L-2.1 543.9 L1.6 552.6 L5.5 561.1 L9.4 569.5 L13.5 577.8 L17.7 585.9 L22.0 593.9 L26.5 601.7 L31.1 609.4 L35.8 616.9 L40.7 624.3 L45.7 631.5 L50.8 638.6 L56.1 645.5 L61.5 652.3 L67.0 658.9 L72.7 665.4 L78.5 671.7 L84.4 677.9 L90.5 683.8 L96.7 689.6 L103.0 695.3 L109.5 700.8 L116.1 706.1 L122.8 711.2 L129.7 716.2 L136.7 721.0 L143.8 725.6 L151.0 730.0 L158.4 734.2 L165.9 738.3 L173.6 742.2 L181.3 745.9 L189.2 749.4 L197.2 752.8 L205.3 755.9 L213.5 758.9 L221.8 761.7 L230.3 764.3 L238.8 766.7 L247.5 768.9 L256.3 771.0 L256.3 771.0 L247.6 768.5 L239.1 765.9 L230.6 763.1 L222.3 760.2 L214.2 757.1 L206.1 753.8 L198.2 750.4 L190.3 746.8 L182.7 743.1 L175.1 739.2 L167.6 735.1 L160.3 730.9 L153.1 726.6 L146.0 722.1 L139.0 717.5 L132.2 712.7 L125.4 707.7 L118.8 702.6 L112.3 697.4 L105.9 692.0 L99.6 686.4 L93.4 680.7 L87.4 674.9 L81.4 668.9 L75.6 662.7 L69.9 656.4 L64.3 650.0 L58.8 643.4 L53.5 636.6 L48.2 629.7 L43.1 622.6 L38.1 615.4 L33.2 608.0 L28.5 600.5 L23.9 592.8 L19.4 585.0 L15.0 577.0 L10.8 568.9 L6.6 560.6 L2.6 552.1 L-1.2 543.6 L-4.9 534.8 L-8.5 526.0 L-12.0 516.9 L-15.3 507.8 L-18.5 498.4 L-21.5 489.0 L-24.4 479.4Z",
  "dur": 22,
  "dl": -2.5,
  "fx": -190,
  "fy": 150
 },
 {
  "k": "bl2",
  "x1": 10,
  "y1": 534,
  "x2": 322,
  "y2": 770,
  "mid": "M-28 408 C12 618 132 748 322 770",
  "d": "M10.3 534.3 L14.0 542.7 L17.8 550.9 L21.7 559.1 L25.7 567.1 L29.9 574.9 L34.1 582.7 L38.5 590.3 L43.0 597.7 L47.7 605.0 L52.4 612.2 L57.3 619.2 L62.3 626.1 L67.4 632.9 L72.6 639.5 L78.0 646.0 L83.4 652.3 L89.1 658.4 L94.8 664.5 L100.6 670.3 L106.6 676.1 L112.7 681.6 L118.9 687.1 L125.3 692.3 L131.7 697.4 L138.3 702.4 L145.0 707.2 L151.9 711.8 L158.8 716.2 L165.9 720.5 L173.1 724.7 L180.4 728.6 L187.9 732.4 L195.4 736.1 L203.1 739.5 L210.9 742.8 L218.8 745.9 L226.8 748.8 L235.0 751.6 L243.2 754.2 L251.6 756.6 L260.1 758.8 L268.6 760.9 L277.3 762.8 L286.1 764.5 L295.0 766.0 L304.1 767.4 L313.2 768.6 L322.4 769.6 L322.4 769.6 L313.2 768.3 L304.1 766.8 L295.2 765.2 L286.3 763.4 L277.6 761.4 L269.0 759.3 L260.5 757.0 L252.2 754.6 L243.9 752.0 L235.8 749.3 L227.7 746.4 L219.8 743.3 L212.0 740.1 L204.3 736.8 L196.7 733.3 L189.3 729.6 L181.9 725.8 L174.7 721.9 L167.5 717.8 L160.5 713.5 L153.6 709.1 L146.8 704.6 L140.1 699.9 L133.5 695.1 L127.1 690.1 L120.7 684.9 L114.5 679.6 L108.3 674.2 L102.3 668.6 L96.4 662.9 L90.6 657.0 L84.9 650.9 L79.4 644.7 L73.9 638.4 L68.6 631.9 L63.4 625.3 L58.3 618.5 L53.3 611.6 L48.4 604.5 L43.7 597.3 L39.1 589.9 L34.6 582.4 L30.2 574.7 L26.0 566.9 L21.9 559.0 L17.9 550.9 L14.0 542.7 L10.3 534.3Z",
  "dur": 22,
  "dl": -3.0,
  "fx": -190,
  "fy": 150
 },
 {
  "k": "tr0",
  "x1": 120,
  "y1": -50,
  "x2": 452,
  "y2": 250,
  "mid": "M120 -50 C260 -10 390 70 452 250",
  "d": "M120.0 -50.0 L128.7 -47.4 L137.4 -44.7 L146.1 -41.8 L154.7 -38.9 L163.2 -35.8 L171.7 -32.5 L180.2 -29.2 L188.6 -25.7 L197.0 -22.1 L205.3 -18.3 L213.5 -14.4 L221.6 -10.4 L229.7 -6.2 L237.8 -1.9 L245.7 2.6 L253.6 7.2 L261.4 11.9 L269.1 16.9 L276.7 21.9 L284.2 27.1 L291.7 32.5 L299.0 38.1 L306.3 43.8 L313.5 49.7 L320.6 55.7 L327.5 61.9 L334.4 68.3 L341.2 74.9 L347.9 81.6 L354.4 88.6 L360.9 95.7 L367.2 103.0 L373.5 110.5 L379.6 118.2 L385.6 126.2 L391.5 134.3 L397.3 142.6 L403.0 151.2 L408.5 160.0 L413.9 169.0 L419.2 178.3 L424.3 187.8 L429.3 197.5 L434.2 207.5 L438.9 217.7 L443.4 228.2 L447.8 239.0 L452.0 250.0 L452.0 250.0 L448.3 238.8 L444.4 227.8 L440.3 217.1 L436.1 206.6 L431.7 196.4 L427.0 186.4 L422.3 176.6 L417.3 167.1 L412.2 157.8 L406.9 148.8 L401.4 139.9 L395.8 131.3 L390.0 123.0 L384.1 114.8 L378.0 106.9 L371.7 99.2 L365.3 91.7 L358.8 84.5 L352.2 77.4 L345.4 70.6 L338.5 64.0 L331.4 57.6 L324.3 51.4 L317.0 45.3 L309.7 39.5 L302.2 33.9 L294.6 28.5 L287.0 23.2 L279.2 18.1 L271.4 13.2 L263.4 8.5 L255.5 3.9 L247.4 -0.5 L239.3 -4.7 L231.1 -8.8 L222.8 -12.7 L214.5 -16.5 L206.1 -20.2 L197.7 -23.7 L189.2 -27.1 L180.7 -30.4 L172.1 -33.5 L163.5 -36.5 L154.9 -39.4 L146.2 -42.2 L137.5 -44.9 L128.7 -47.5 L120.0 -50.0Z",
  "dur": 22,
  "dl": -16.0,
  "fx": 170,
  "fy": -170
 },
 {
  "k": "tr1",
  "x1": 152,
  "y1": -24,
  "x2": 422,
  "y2": 212,
  "mid": "M110 -37 C250 3 380 83 442 263",
  "d": "M152.0 -23.9 L158.9 -21.4 L165.7 -18.8 L172.5 -16.2 L179.2 -13.4 L185.9 -10.5 L192.6 -7.6 L199.2 -4.5 L205.8 -1.4 L212.3 1.8 L218.8 5.1 L225.3 8.6 L231.7 12.1 L238.0 15.7 L244.3 19.4 L250.6 23.2 L256.8 27.1 L262.9 31.1 L269.0 35.1 L275.1 39.3 L281.0 43.6 L286.9 48.0 L292.8 52.5 L298.6 57.2 L304.4 61.9 L310.0 66.7 L315.7 71.6 L321.2 76.7 L326.7 81.8 L332.1 87.1 L337.5 92.5 L342.8 98.0 L348.0 103.6 L353.2 109.4 L358.3 115.2 L363.3 121.2 L368.3 127.3 L373.2 133.6 L378.0 140.0 L382.8 146.5 L387.4 153.2 L392.0 160.0 L396.5 166.9 L401.0 174.0 L405.3 181.2 L409.6 188.6 L413.8 196.2 L417.8 203.9 L421.8 211.7 L421.8 211.7 L418.2 203.7 L414.5 195.8 L410.6 188.1 L406.7 180.5 L402.6 173.0 L398.5 165.7 L394.2 158.6 L389.8 151.6 L385.3 144.7 L380.8 138.0 L376.1 131.4 L371.3 125.0 L366.4 118.7 L361.5 112.6 L356.4 106.6 L351.2 100.7 L346.0 95.0 L340.6 89.4 L335.2 84.0 L329.7 78.7 L324.1 73.5 L318.5 68.4 L312.8 63.5 L306.9 58.7 L301.1 54.1 L295.1 49.5 L289.1 45.1 L283.1 40.8 L276.9 36.6 L270.8 32.5 L264.5 28.6 L258.2 24.7 L251.9 21.0 L245.5 17.3 L239.1 13.8 L232.6 10.4 L226.1 7.0 L219.5 3.8 L212.9 0.6 L206.3 -2.4 L199.6 -5.4 L192.9 -8.3 L186.1 -11.1 L179.4 -13.8 L172.6 -16.4 L165.8 -19.0 L158.9 -21.5 L152.0 -23.9Z",
  "dur": 22,
  "dl": -16.5,
  "fx": 170,
  "fy": -170
 },
 {
  "k": "tr2",
  "x1": 191,
  "y1": 8,
  "x2": 433,
  "y2": 276,
  "mid": "M101 -24 C241 16 371 96 433 276",
  "d": "M191.1 8.4 L197.6 11.5 L204.0 14.6 L210.3 17.8 L216.6 21.1 L222.9 24.5 L229.1 28.0 L235.3 31.5 L241.4 35.2 L247.5 39.0 L253.5 42.9 L259.5 46.9 L265.4 50.9 L271.2 55.1 L277.0 59.4 L282.8 63.8 L288.5 68.3 L294.1 72.9 L299.6 77.6 L305.1 82.4 L310.5 87.3 L315.9 92.3 L321.2 97.5 L326.4 102.7 L331.6 108.1 L336.7 113.6 L341.7 119.2 L346.7 124.9 L351.6 130.7 L356.4 136.7 L361.1 142.8 L365.8 149.0 L370.4 155.3 L374.9 161.8 L379.4 168.4 L383.7 175.1 L388.0 182.0 L392.2 189.0 L396.4 196.1 L400.4 203.4 L404.4 210.8 L408.2 218.4 L412.0 226.1 L415.7 234.0 L419.3 242.0 L422.9 250.1 L426.3 258.5 L429.6 267.0 L432.8 275.6 L432.8 275.6 L429.9 266.9 L426.8 258.3 L423.7 249.8 L420.4 241.5 L417.0 233.4 L413.5 225.4 L409.9 217.6 L406.2 209.9 L402.4 202.3 L398.5 194.9 L394.5 187.7 L390.4 180.5 L386.2 173.6 L381.9 166.8 L377.5 160.1 L372.9 153.5 L368.3 147.1 L363.7 140.8 L358.9 134.7 L354.0 128.7 L349.1 122.9 L344.0 117.1 L338.9 111.5 L333.7 106.0 L328.5 100.7 L323.1 95.5 L317.7 90.4 L312.3 85.4 L306.7 80.6 L301.1 75.8 L295.4 71.2 L289.7 66.7 L283.9 62.3 L278.0 58.0 L272.1 53.8 L266.2 49.8 L260.2 45.8 L254.1 42.0 L248.0 38.2 L241.8 34.5 L235.6 31.0 L229.4 27.5 L223.1 24.1 L216.8 20.8 L210.4 17.6 L204.0 14.5 L197.6 11.4 L191.1 8.4Z",
  "dur": 22,
  "dl": -17.0,
  "fx": 170,
  "fy": -170
 }
];

/** Calm background: soft gradient lives in CSS; shooting-star streaks drawn along winding curves in the club hue.
 *  `intro`: the streaks skate in from outside the screen, staggered, like players onto the ice. */
function OnbBg({ intro = false }: { intro?: boolean }) {
  return (
    <div className={`onb-bg${intro ? " intro" : ""}`} aria-hidden="true">
      <svg viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice">
        <defs>
          {STREAKS.map((t) => (
            <linearGradient key={t.k} id={`sg-${t.k}`} gradientUnits="userSpaceOnUse" x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2}>
              <stop offset="0" stopOpacity="0" /><stop offset=".55" stopOpacity=".5" /><stop offset="1" stopOpacity=".95" />
            </linearGradient>
          ))}
          {STREAKS.map((t, i) => (
            <mask key={t.k} id={`mk-${t.k}`} maskUnits="userSpaceOnUse" x="-200" y="-100" width="800" height="1000">
              <path className="reveal" pathLength={1} d={t.mid} fill="none" stroke="#fff" strokeWidth="60" strokeLinecap="round" style={intro ? { animationDelay: `${0.1 + (i % 3) * 0.26 + Math.floor(i / 3) * 0.5}s` } : { animationDuration: `${t.dur}s`, animationDelay: `${t.dl}s` }} />
            </mask>
          ))}
        </defs>
        {STREAKS.map((t, i) => (
          <g key={t.k} className="streak" style={(intro ? { animationDelay: `${0.1 + (i % 3) * 0.26 + Math.floor(i / 3) * 0.5}s`, "--fx": `${t.fx}px`, "--fy": `${t.fy}px` } : { animationDuration: `${t.dur}s`, animationDelay: `${t.dl}s` }) as React.CSSProperties}>
            <g mask={`url(#mk-${t.k})`}><path fill={`url(#sg-${t.k})`} d={t.d} /></g>
          </g>
        ))}
      </svg>
    </div>
  );
}

/** Football: solid ball in currentColor, seams cut out with a mask (pentagon, spokes, rim cells). */
const BALL_SEAMS = "M12.00 7.70 L16.09 10.67 L14.53 15.48 L9.47 15.48 L7.91 10.67ZM12.00 7.70L12.00 3.80M12.00 3.80L6.00 1.61M12.00 3.80L18.00 1.61M16.09 10.67L19.80 9.47M19.80 9.47L20.03 3.08M19.80 9.47L23.74 14.49M14.53 15.48L16.82 18.63M16.82 18.63L22.96 16.88M16.82 18.63L13.25 23.93M9.47 15.48L7.18 18.63M7.18 18.63L10.75 23.93M7.18 18.63L1.04 16.88M7.91 10.67L4.20 9.47M4.20 9.47L0.26 14.49M4.20 9.47L3.97 3.08";
const Ball = () => {
  const id = useId();
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="ball">
      <mask id={id} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24" style={{ maskType: "luminance" }}>
        <rect width="24" height="24" fill="#fff" />
        <path d={BALL_SEAMS} fill="none" stroke="#000" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
        <path d={BALL_SEAMS.slice(0, BALL_SEAMS.indexOf("M", 1))} fill="#000" />
      </mask>
      <circle cx="12" cy="12" r="11" fill="currentColor" mask={`url(#${id})`} />
    </svg>
  );
};

/** Three short motion lines behind the moving ball. */
const BallTrail = () => (
  <svg viewBox="0 0 16 24" aria-hidden="true" className="ball-trail">
    <path d="M14 7Q8 7 3 9M15 12H1M14 17Q8 17 3 15" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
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
      <span className="onb-ball" aria-hidden="true"><span className="onb-ball-in" key={step} data-dir={dir}><Ball /></span><span className="onb-trail" key={`t${step}`} data-dir={dir}><BallTrail /></span></span>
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

/** Gives a one-colour SVG depth: tinted gradient fill plus a glass sheen laid over the same shapes (tokens only, themed by CSS). */
function glassSvg(svg: string, id: string): string {
  const lastMask = svg.lastIndexOf("</mask>");
  const start = lastMask < 0 ? svg.indexOf(">") + 1 : lastMask + "</mask>".length;
  const end = svg.lastIndexOf("</svg>");
  const shapes = svg.slice(start, end);
  if (!shapes.includes("currentColor")) return svg;
  const defs = `<defs><linearGradient id="${id}-g" gradientUnits="objectBoundingBox" x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" style="stop-color:var(--art-hi)"/><stop offset="1" style="stop-color:var(--art-lo)"/></linearGradient><linearGradient id="${id}-s" x1="0" y1="0" x2="0.4" y2="1"><stop offset="0" style="stop-color:var(--glass-stroke-hi);stop-opacity:.55"/><stop offset=".5" style="stop-color:var(--glass-stroke-hi);stop-opacity:0"/></linearGradient></defs>`;
  const body = shapes.split("currentColor").join(`url(#${id}-g)`);
  const sheen = `<g class="art-sheen">${shapes.split("currentColor").join(`url(#${id}-s)`)}</g>`;
  const open = svg.indexOf(">") + 1;
  return svg.slice(0, open) + defs + svg.slice(open, start) + body + sheen + svg.slice(end);
}
const glassArt = glassSvg;
const LOGO_MARK = glassSvg(markSvg, "logo-mark");
const LOGO_FULL = glassSvg(logoSvg, "logo-full");

const STEPS = [
  { key: "welcome", title: "Tervetuloa Club Coach", text: "Seuran arki, yhdessä paikassa.", Art: null },
  { key: "events", title: "Kaikki tapahtumat yhdessä paikassa", text: "Näet harjoitukset ja ottelut ja ilmoittaudut yhdellä napautuksella.", Art: glassArt(eventsArt, "art-events") },
  { key: "messages", title: "Viestit ja laskut helposti", text: "Valmentajan viestit ja laskut samassa paikassa, ei hukkuvia ketjuja.", Art: glassArt(messagesArt, "art-messages") },
  { key: "card", title: "Jäsenkortti aina mukana", text: "Näytä QR-koodi ovella tai kentällä.", Art: glassArt(cardArt, "art-card") },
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
    const t1 = window.setTimeout(() => setPhase(1), 1500);
    const t2 = window.setTimeout(() => setPhase(2), 2500);
    const t3 = window.setTimeout(() => setStage("steps"), 3100);
    return () => [t1, t2, t3].forEach(window.clearTimeout);
  }, [stage]);

  if (stage === "intro") {
    return (
      <div className="onb onb-intro" data-phase={phase}>
        <OnbBg intro />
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
