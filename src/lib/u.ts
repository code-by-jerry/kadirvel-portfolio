import type { CSSProperties } from "react";

/** Converts a pixel value from the 1440px-wide Figma frames into a width-relative length. */
export const u = (n: number) => `calc(var(--u) * ${n})`;

/**
 * Position from the Figma frame (x, y, width, height in design px).
 * Pair with the ABS class: it only takes effect from the `lg` breakpoint up,
 * below that the element simply flows in the page.
 */
export const at = (x: number, y: number, w?: number, h?: number) =>
  ({
    "--x": u(x),
    "--y": u(y),
    ...(w === undefined ? {} : { "--w": u(w) }),
    ...(h === undefined ? {} : { "--h": u(h) }),
  }) as CSSProperties;

// The max() term centres the 1440px frame inside wider sections.
export const ABS =
  "lg:absolute lg:left-[calc(var(--x)_+_max(0px,50%_-_var(--u)_*_720))] lg:top-[calc(var(--y)_+_var(--pad-y,0px))] lg:w-(--w) lg:h-(--h)";
