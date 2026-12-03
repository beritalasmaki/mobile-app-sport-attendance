import { useEffect, useState } from "react";
import type { Mode, ThemeId } from "@club-coach/shared";

const THEMES: ThemeId[] = ["blue", "pitch", "yellow"];
const params = new URLSearchParams(window.location.search);
const pick = <T extends string>(v: string | null, all: readonly T[], fallback: T): T => (all.includes(v as T) ? (v as T) : fallback);

/** Theme from ?theme=, mode from ?mode= or the OS setting. Both are applied as data attributes on <html>. */
export function useTheme(defaultTheme: ThemeId) {
  const [theme, setTheme] = useState<ThemeId>(pick(params.get("theme"), THEMES, defaultTheme));
  const [mode, setMode] = useState<Mode>(
    pick(params.get("mode"), ["light", "dark"] as const, window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"),
  );
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.mode = mode;
  }, [theme, mode]);
  return { theme, setTheme, mode, setMode, themes: THEMES };
}
