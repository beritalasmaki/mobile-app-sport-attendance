import { PersonShape } from "./Person";

/**
 * Player sticker (Figma "Tarra · leikkuri"): the placeholder person from Figma with its own style
 * (white fill, 1 px light-grey edge, soft shadow -2/2, blur 16), cut off behind the person selector.
 * No real photos until rights are confirmed.
 */
/** Test photos (local only): one per club theme. */
const PHOTOS: Record<string, { src: string; width: number }> = {
  blue: { src: "players/zlatan.png", width: 243 },
  pitch: { src: "players/ronaldo.png", width: 215 },
  yellow: { src: "players/neymar.png", width: 190 },
};

export function Sticker({ scale = 1, theme }: { scale?: number; theme?: string }) {
  const photo = theme ? PHOTOS[theme] : undefined;
  if (photo && new URLSearchParams(window.location.search).has("photos")) {
    return (
      <div className="sticker" aria-hidden="true" style={{ transform: `scale(${scale})` }}>
        <img className="sticker-photo" src={`${import.meta.env.BASE_URL}${photo.src}`} alt="" style={{ width: photo.width }} />
      </div>
    );
  }
  return (
    <div className="sticker" aria-hidden="true" style={{ transform: `scale(${scale})` }}>
      <svg width="402" height="272" viewBox="0 0 402 272">
        <g transform="translate(83.7 64)"><PersonShape /></g>
      </svg>
    </div>
  );
}
