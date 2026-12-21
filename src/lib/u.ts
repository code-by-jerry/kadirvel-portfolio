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

export const ABS = "lg:absolute lg:left-(--x) lg:top-(--y) lg:w-(--w) lg:h-(--h)";
