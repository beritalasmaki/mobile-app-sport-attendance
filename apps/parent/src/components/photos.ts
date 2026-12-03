/** Test photos (opt-in with ?photos=1): one per club theme. */
export const PHOTOS: Record<string, { src: string; width: number }> = {
  blue: { src: "players/zlatan.png", width: 243 },
  pitch: { src: "players/ronaldo.png", width: 215 },
  yellow: { src: "players/neymar.png", width: 190 },
};

export function photoFor(theme?: string) {
  if (!theme || !PHOTOS[theme]) return undefined;
  if (!new URLSearchParams(window.location.search).has("photos")) return undefined;
  return { ...PHOTOS[theme], url: `${import.meta.env.BASE_URL}${PHOTOS[theme].src}` };
}
