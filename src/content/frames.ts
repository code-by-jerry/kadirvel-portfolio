/**
 * Desktop gallery pages, one entry per Figma frame (1440 x 1024).
 * Slots are [x, y, width, height] in design px and are filled with the
 * gallery's items in order (wide videos come last).
 */
export type Slot = [x: number, y: number, w: number, h: number];
export type Frame = { titleY?: number; round?: boolean; slots: Slot[] };

const reels = (xs: number[], y = 138, h = 747): Slot[] => xs.map((x) => [x, y, 420, h]);
const banner = (y: number, h: number, titleY?: number, x = 65): Frame => ({
  titleY,
  slots: [[x, y, 1310, h]],
});

// Figma puts some titles at y=0; 40 keeps them off the previous page.
export const frames: Record<string, Frame[]> = {
  "1. Posters": [
    {
      titleY: 145,
      slots: [
        [60, 315, 410, 546],
        [515, 315, 410, 547],
        [970, 314, 410, 547],
      ],
    },
  ],
  "2. Thumbnails": [{ titleY: 40, round: true, slots: reels([60, 510, 960]) }],
  "3. Product Reels": [
    { titleY: 40, round: true, slots: reels([60, 510, 960]) },
    { round: true, slots: [[45, 132, 1350, 760]] },
  ],
  "4. Talking Head Reels": [
    {
      titleY: 40,
      round: true,
      slots: [
        [58, 138, 420, 746],
        [510, 139, 420, 745],
        [962, 137, 420, 747],
      ],
    },
  ],
  "1. Ad Statics": [
    {
      titleY: 145,
      slots: [
        [60, 303, 420, 525],
        [510, 303, 420, 525],
        [960, 303, 420, 525],
      ],
    },
  ],
  "2. Ads size variations": [
    {
      titleY: 40,
      slots: [
        [60, 109, 400, 400],
        [510, 109, 420, 747],
        [60, 525, 400, 400],
        [966, 109, 420, 747],
      ],
    },
  ],
  "3. Product Offer Reels": [{ titleY: 40, round: true, slots: reels([65, 510, 955]) }],
  "4. Founder’s driven ads content": [
    { titleY: 77, round: true, slots: reels([56, 510, 964], 198) },
  ],
  "1. Desktop Banners": [
    banner(262, 557, 145, 60),
    banner(216, 592),
    banner(233, 557),
    banner(256, 512),
    banner(233, 557),
    banner(137, 749),
    banner(143, 737),
    banner(163, 697),
    banner(233, 557),
  ],
  "2. Mobile Banners": [
    {
      titleY: 40,
      slots: [
        [55, 226, 420, 572],
        [510, 226, 420, 572],
        [965, 226, 420, 572],
      ],
    },
  ],
  // The sites run off the bottom of the page and scroll inside their frames
  "3. Website Designs": [
    {
      titleY: 103,
      slots: [
        [38, 313, 420, 711],
        [480, 216, 479, 808],
        [969, 313, 420, 711],
      ],
    },
  ],
  "": [
    { round: true, slots: reels([69, 510, 951]) },
    { round: true, slots: reels([67, 510, 953]) },
    { round: true, slots: reels([69, 510, 951], 162, 748) },
    { round: true, slots: [[45, 131, 1350, 762]] },
  ],
};
