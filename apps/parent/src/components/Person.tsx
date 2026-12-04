export type PersonVariant = "jaakko" | "aino" | "sami" | "lea" | "samuel" | "lilja";

/** Which placeholder variant belongs to a person (prototype: by first name). */
const VARIANTS: PersonVariant[] = ["jaakko", "aino", "sami", "lea", "samuel", "lilja"];
export const personVariant = (firstName: string): PersonVariant => VARIANTS.find((v) => v === firstName.toLowerCase()) ?? "jaakko";

/** AI-generated portraits of six fictional children (made by the owner; Sami, Lea, Samuel and Lilja cut from one group image to test skin tones and hair colours), background removed. `sticker` has a white outline. */
export const playerPhoto = (v: PersonVariant = "jaakko") => ({
  cutout: `${import.meta.env.BASE_URL}players/${v}.png`,
  sticker: `${import.meta.env.BASE_URL}players/${v}-sticker.png`,
});

/**
 * Placeholder person from the Figma vector (node 402:4234): white head and shoulders, 1 px light-grey edge. 243 x 208 viewBox.
 * Two variants so the prototype can tell the two children apart: Jaakko has short hair, Aino long hair with a fringe.
 * Hair uses the existing metal grey token, no new colour.
 */
export function PersonShape({ variant = "jaakko" }: { variant?: PersonVariant }) {
  return (
    <g className="person-shape">
      {variant === "aino" && <path className="person-hair" d="M 58 56 C 58 18 88 -5 122 -5 C 156 -5 186 18 186 56 L 192 132 C 193 148 172 148 162 128 L 82 128 C 72 148 51 148 52 132 Z" />}
      <path d="M 177 55 C 177 85.376 152.376 110 122 110 C 91.624 110 67 85.376 67 55 C 67 24.624 91.624 0 122 0 C 152.376 0 177 24.624 177 55 Z" />
      <path d="M 7.2 138.5 C -9 160.277 7.2 208 7.2 208 L 235.2 208 C 235.2 208 251.921 159.879 235.2 138.5 C 221.484 120.964 182.2 117.5 182.2 117.5 L 70.7 117.5 C 70.7 117.5 22.789 117.543 7.2 138.5 Z" />
      {variant === "jaakko" && <path className="person-hair" d="M 67 54 C 66 22 92 -2 122 -2 C 152 -2 178 22 177 54 C 168 44 146 36 122 36 C 98 36 76 44 67 54 Z" />}
      {variant === "aino" && <path className="person-hair" d="M 67 54 C 68 22 94 -2 122 -2 C 150 -2 176 22 177 54 C 160 46 140 30 126 22 C 112 36 90 48 67 54 Z" />}
    </g>
  );
}
