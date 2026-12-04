import type { SVGProps } from "react";

/** "Talo ja pallo": kotikenttä/päämaja. Solid, 24 px, väri currentColor (sama kieli kuin Heroicons solid). */
export function HomeBallIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 3 2.8 10.8H5v8.5q0 1.2 1.2 1.2h11.6q1.2 0 1.2-1.2v-8.5h2.2L12 3ZM12 11.4a3.6 3.6 0 1 0 0 7.2 3.6 3.6 0 0 0 0-7.2ZM12 13.4a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2Z"
      />
    </svg>
  );
}
