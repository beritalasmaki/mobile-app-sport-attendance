import { useLayoutEffect, useRef, type RefObject } from "react";

/**
 * Moves a sliding indicator (CSS vars --x and --w on the container) under the active child.
 * The active child is the one matching `selector` (e.g. [aria-selected="true"]). Re-measures on resize.
 */
export function useSlider<T extends HTMLElement>(selector: string, dep: unknown): RefObject<T | null> {
  const ref = useRef<T>(null);
  useLayoutEffect(() => {
    const box = ref.current;
    if (!box) return;
    const place = () => {
      const el = box.querySelector<HTMLElement>(selector);
      if (!el) { box.style.setProperty("--on", "0"); return; }
      box.style.setProperty("--x", `${el.offsetLeft}px`);
      box.style.setProperty("--w", `${el.offsetWidth}px`);
      box.style.setProperty("--h", `${el.offsetHeight}px`);
      box.style.setProperty("--y", `${el.offsetTop}px`);
      box.style.setProperty("--on", "1");
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(box);
    return () => ro.disconnect();
  }, [selector, dep]);
  return ref;
}
