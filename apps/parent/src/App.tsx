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
    return Math.min(1, (window.innerHeight - 140) / (two ? 880 : 848), (window.innerWidth - 48) / (two ? BOTH_W : 402));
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
  return (
    <div className="stage">
      <div className="devices" style={{ ["--fit" as string]: scale }}>
        <Phone platform="ios" initial="home" />
        <Phone platform="android" initial="events" />
      </div>
      <ThemeSwitcher theme={theme} mode={mode} themes={themes} setTheme={setTheme} setMode={setMode} />
    </div>
  );
}
