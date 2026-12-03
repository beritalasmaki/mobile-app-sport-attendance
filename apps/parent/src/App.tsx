import { useEffect, useState } from "react";
import { createHomeData } from "@club-coach/shared";
import { useTheme } from "./useTheme";
import { Phone } from "./components/Phone";
import { ThemeSwitcher } from "./components/ThemeSwitcher";

const BOTH_W = 402 + 48 + 412; // iOS + gap + Android (Android only from 940 px)
const TWO = 940;

/** Scale for the device showcase so both phones and the switcher fit the window. */
function useFit() {
  const calc = () => {
    const two = window.innerWidth >= TWO;
    return Math.min(1, (window.innerHeight - 200) / (two ? 880 : 848), (window.innerWidth - 48) / (two ? BOTH_W : 402));
  };
  const [scale, setScale] = useState(calc);
  useEffect(() => {
    const on = () => setScale(calc());
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  return scale;
}

export function App() {
  const { theme, setTheme, mode, setMode, themes } = useTheme(createHomeData().club.theme);
  const scale = useFit();
  const [run, setRun] = useState(0); // bumping the key restarts both phones, so the onboarding plays again
  return (
    <div className="stage">
      <div className="devices" style={{ ["--fit" as string]: scale }}>
        <figure className="device">
          <figcaption className="device-label"><b>iPhone</b><span>iOS</span></figcaption>
          <Phone key={`ios-${run}`} platform="ios" initial="home" onTheme={setTheme} />
        </figure>
        <figure className="device">
          <figcaption className="device-label"><b>Android-puhelin</b><span>Android</span></figcaption>
          <Phone key={`android-${run}`} platform="android" initial="home" onTheme={setTheme} />
        </figure>
      </div>
      <ThemeSwitcher theme={theme} mode={mode} themes={themes} setTheme={setTheme} setMode={setMode} onReplay={() => { if (window.location.hash) history.replaceState(null, "", window.location.pathname); setRun((n) => n + 1); }} />
    </div>
  );
}
