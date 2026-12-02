import { PersonShape } from "./Person";

/**
 * Player sticker (Figma "Tarra · leikkuri"): the placeholder person from Figma with its own style
 * (white fill, 1 px light-grey edge, soft shadow -2/2, blur 16), cut off behind the person selector.
 * No real photos until rights are confirmed.
 */
export function Sticker({ scale = 1 }: { scale?: number }) {
  return (
    <div className="sticker" aria-hidden="true" style={{ transform: `scale(${scale})` }}>
      <svg width="402" height="272" viewBox="0 0 402 272">
        <g transform="translate(83.7 64)"><PersonShape /></g>
      </svg>
    </div>
  );
}
