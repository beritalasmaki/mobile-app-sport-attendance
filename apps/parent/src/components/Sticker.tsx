import { playerPhoto, type PersonVariant } from "./Person";

/**
 * Player sticker (Figma "Tarra · leikkuri"): the child's portrait as a cut-out sticker with a soft layered shadow behind and a baked-in inner shadow (no white edge),
 * cut off behind the person selector. Portraits are AI-generated, fictional children.
 */
export function Sticker({ scale = 1, variant }: { scale?: number; variant?: PersonVariant }) {
  return (
    <div className="sticker" aria-hidden="true" style={{ transform: `scale(${scale})` }}>
      <img className="sticker-photo" src={playerPhoto(variant).sticker} alt="" />
    </div>
  );
}
