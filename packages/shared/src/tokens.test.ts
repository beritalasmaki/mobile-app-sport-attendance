import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// Accessibility check of the token pairs used by the home screen, for all themes x modes.
const t = JSON.parse(readFileSync(new URL("../../../design/tokens.json", import.meta.url), "utf8"));
const lin = (x: number) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4);
const L = (h: string) => { const [r, g, b] = [1, 3, 5].map((i) => lin(parseInt(h.slice(i, i + 2), 16) / 255)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a: string, b: string) => { const [x, y] = [L(a), L(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

describe.each(Object.keys(t.themes))("theme %s", (theme) => {
  describe.each(["light", "dark"] as const)("%s", (mode) => {
    const r = { ...t.shared[mode], ...t.themes[theme][mode] } as Record<string, string>;
    const dark = mode === "dark";
    // dark mode: action = bright club fill with dark label (contrast fix); light: action/primary
    const actionBg = dark ? r["fill/club"] : r["action/primary"];
    const actionFg = dark ? r["text/on-accent"] : r["action/on-primary"];
    const pairs: [string, string, string, number][] = [
      ["text/primary on raised", r["text/primary"], r["bg/raised"], 4.5],
      ["text/secondary on raised", r["text/secondary"], r["bg/raised"], 4.5],
      ["text/muted on raised", r["text/muted"], r["bg/raised"], 4.5],
      ["text/accent on raised", r["text/accent"], r["bg/raised"], 4.5],
      ["text/accent on base", r["text/accent"], r["bg/base"], 4.5],
      ["action label on action", actionFg, actionBg, 4.5],
      ["action vs card (UI component 3:1)", actionBg, r["bg/raised"], 3],
      ["card vs sheet", r["bg/raised"], r["bg/base"], 1.1],
      ["border vs sheet", r["border/default"], r["bg/base"], dark ? 2.5 : 1.3],
      ["badge label on danger", r["text/on-fill"], r["status/danger"], 4.5],
      ...(dark ? ([["active pill vs bar (UI component 3:1)", r["fill/club"], r["bg/raised"], 3], ["active label on pill", r["text/on-accent"], r["fill/club"], 4.5]] as [string, string, string, number][]) : []),
    ];
    it.each(pairs)("%s", (_label, a, b, min) => expect(ratio(a, b)).toBeGreaterThanOrEqual(min));
  });
});
