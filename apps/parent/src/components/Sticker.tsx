import { playerPhoto, type PersonVariant } from "./Person";

/**
 * Player sticker (Figma "Tarra · leikkuri"): the child's portrait as a round sticker with a white edge and soft shadow,
 * cut off behind the person selector. Portraits are AI-generated, fictional children.
 */
export function Sticker({ scale = 1, variant }: { scale?: number; variant?: PersonVariant }) {
  return (
    <div className="sticker" aria-hidden="true" style={{ transform: `scale(${scale})` }}>
      <img className="sticker-photo" src={playerPhoto(variant).circle} alt="" width="240" height="240" />
    </div>
  );
}
