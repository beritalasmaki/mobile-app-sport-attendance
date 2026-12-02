import type { Mode, ThemeId } from "@club-coach/shared";

const LABEL: Record<ThemeId, string> = { blue: "Sininen", pitch: "Pitch", yellow: "Keltainen" };

interface Props { theme: ThemeId; mode: Mode; themes: ThemeId[]; setTheme: (t: ThemeId) => void; setMode: (m: Mode) => void }

/** Prototype control, only shown next to the phone frame on wide screens. */
export function ThemeSwitcher({ theme, mode, themes, setTheme, setMode }: Props) {
  return (
    <aside className="switcher" data-theme={theme} data-mode="dark" aria-label="Prototyypin asetukset">
      <div role="group" aria-label="Tila">
        {(["light", "dark"] as const).map((m) => (
          <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)}>{m === "light" ? "Vaalea" : "Tumma"}</button>
        ))}
      </div>
      <div role="group" aria-label="Seurateema">
        {themes.map((t) => (
          <button key={t} type="button" aria-pressed={theme === t} onClick={() => setTheme(t)}>{LABEL[t]}</button>
        ))}
      </div>
    </aside>
  );
}
