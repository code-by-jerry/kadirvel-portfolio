/**
 * All site text and work lives here. Images and videos are listed in
 * assets.ts (generated from /public/work).
 */
import { asset, assets, type Asset } from "./assets";

export const profile = {
  name: "Kadirvel",
  title: "Portfolio",
  year: "2027",
  roles: ["Graphic Designer", "Video Editor"],
  email: "kadirvel4860@gmail.com",
  phone: "+91 8523918046",
  location: "Tiruppur, TamilNadu",
};

/** Add the URLs when ready; empty ones show as plain text. */
export const socials = [
  { label: "Behance", href: "" },
  { label: "Instagram", href: "" },
  { label: "LinkedIn", href: "" },
];

export const about = {
  lead: "A graphic designer and video editor with 2 years of experience, creating fashion-focused visuals that stop the scroll.",
  body: "I design social posters, ad creatives, website banners and reels for fashion brands. To me, design is more than a good-looking layout; it is how a product gets noticed, remembered and bought. I mix bold type, clean layouts and fast, trend-aware editing to turn a garment into a story.",
};

export const services = {
  intro:
    "I build fashion creatives that move: bold posts, sharp ad layouts, clean web banners and reels with rhythm. Always on-brand, always made to convert.",
  // Order matches the two rows in the design (read across, then down)
  list: [
    "Social Media",
    "Typography",
    "Ad Creatives",
    "Web Banners",
    "Reels Editing",
    "Website Design",
    "AI Visuals",
    "Fashion Layout",
  ],
};

/** Text between ** is bold, as in Figma. */
export const tools =
  "**Photoshop, Illustrator, Premiere Pro, Canva, Adobe Express** and AI tools like **Higgsfield, HeyGen, ElevenLabs**. I use them across design, editing and creative exploration, from a first concept to the final export.";

export const experience = {
  period: "2024 - Present",
  role: "Jr. Creative Designer",
  company: "WePix Digital Media",
  summary: "Fashion-niche creatives: social posters, ads, banners and reels.",
};

export const contents = [
  { label: "Social Media.", href: "#social" },
  { label: "Ad creatives.", href: "#ads" },
  { label: "Website & Banners.", href: "#web" },
  { label: "AI Images & Videos.", href: "#ai" },
];

/* ---------- Work ---------- */

export type Tile = {
  src: string;
  /** Poster image for videos */
  poster?: string;
  video?: string;
  alt: string;
  w: number;
  h: number;
};

const label = (name: string) =>
  name
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

function tile(a: Asset, alt: string): Tile {
  const isVideo = a.f.endsWith(".mp4");
  return {
    src: isVideo ? a.p! : a.f,
    video: isVideo ? a.f : undefined,
    alt,
    w: a.w,
    h: a.h,
  };
}

/** All assets of a folder as tiles, optionally in a given order. */
function folder(name: string, order?: string[]): Tile[] {
  const list = order ? order.map((n) => asset(name, n)) : assets[name];
  return list.map((a) => tile(a, label(a.n)));
}

export type GalleryKind =
  // wideLandscape: landscape items take a full-width row under the others
  | { kind: "grid"; columns: 3 | 4; wideLandscape?: boolean }
  | { kind: "stack" } // one large image per row (desktop banners)
  | { kind: "sites" } // tall website screenshots in a scrolling frame
  | { kind: "sizes" }; // 2 squares stacked + 2 stories

export type Gallery = {
  id?: string;
  title: string;
  items: Tile[];
} & GalleryKind;

export type FanItem = {
  src: string;
  alt: string;
  /** Position and size inside the 1440 x 1024 frame */
  x: number;
  y: number;
  w: number;
  h: number;
  rotate?: number;
  z?: number;
};

export type Category = {
  id: string;
  title: string[];
  fan: FanItem[];
  galleries: Gallery[];
};

const socialFan = (): FanItem[] =>
  assets["social/banners"].map((a, i) => {
    const centers = [241, 564, 884, 1196.5];
    const rotate = [5.15, -7.65, 5.13, -6.18][i];
    return {
      src: a.f,
      alt: `Social media poster ${i + 1}`,
      x: centers[i] - 159.3,
      y: 640 - 212.4,
      w: 318.6,
      h: 424.8,
      rotate,
    };
  });

export const categories: Category[] = [
  {
    id: "social",
    title: ["Social  Media."],
    fan: socialFan(),
    galleries: [
      {
        kind: "grid",
        columns: 3,
        title: "1. Posters",
        items: folder("social/posters"),
      },
      {
        kind: "grid",
        columns: 3,
        title: "2. Thumbnails",
        items: folder("social/thumbnails", ["nvidia", "free-claude-credits", "melody-thumbnail"]),
      },
      {
        id: "reels",
        kind: "grid",
        columns: 3,
        wideLandscape: true,
        title: "3. Product Reels",
        items: folder("social/product-reels"),
      },
      {
        kind: "grid",
        columns: 3,
        title: "4. Talking Head Reels",
        items: folder("social/talking-head", [
          "reviash-confession-video-02",
          "fable-5-returns-instagram-01",
          "vihaag-homegrown-fashion-brand",
        ]),
      },
    ],
  },
  {
    id: "ads",
    title: ["Ad Creatives"],
    fan: [
      { src: asset("ads/banners", "03").f, alt: "Ad creative 1", x: 43, y: 452, w: 300, h: 375 },
      { src: asset("ads/banners", "ai-employees-01").f, alt: "Ad creative 2", x: 359, y: 377, w: 350, h: 350 },
      { src: asset("ads/banners", "ai-employee-05").f, alt: "Ad creative 3", x: 728, y: 477, w: 350, h: 350 },
      { src: asset("ads/banners", "vihaag-ad-static-02").f, alt: "Ad creative 4", x: 1097, y: 418, w: 300, h: 375 },
    ],
    galleries: [
      {
        kind: "grid",
        columns: 3,
        title: "1. Ad Statics",
        items: folder("ads/statics", ["01", "vihaag-ad-static-04", "vihaag-ad-static-03"]),
      },
      {
        kind: "sizes",
        title: "2. Ads size variations",
        items: folder("ads/sizes", [
          "founder-live-chat-square",
          "founder-live-chat-story",
          "mobile-mockup-square",
          "mobile-mockup-story",
        ]),
      },
      {
        kind: "grid",
        columns: 3,
        title: "3. Product Offer Reels",
        items: folder("ads/offer-reels"),
      },
      {
        kind: "grid",
        columns: 3,
        title: "4. Founder’s driven ads content",
        items: folder("ads/founder", [
          "tilde-voiceover-ad-video",
          "a6-s3",
          "vihaag-founder-objection-response-video",
        ]),
      },
    ],
  },
  {
    id: "web",
    title: ["Website Designs", "& Banners"],
    fan: [
      // Lower images sit on top of the higher ones, as in the design
      { src: asset("web/banners", "02").f, alt: "Banner 1", x: 54, y: 443, w: 300, h: 409, z: 2 },
      { src: "/work/web/banners/black-friday-mobile.png", alt: "Banner 2", x: 325, y: 399, w: 300, h: 409, z: 1 },
      { src: asset("web/banners", "03").f, alt: "Banner 3", x: 570, y: 443, w: 300, h: 409, z: 2 },
      { src: asset("web/banners", "formals").f, alt: "Banner 4", x: 828, y: 399, w: 300, h: 409, z: 1 },
      { src: asset("web/banners", "mul-cotton").f, alt: "Banner 5", x: 1086, y: 443, w: 300, h: 409, z: 2 },
    ],
    galleries: [
      {
        kind: "stack",
        title: "1. Desktop Banners",
        items: folder("web/desktop", [
          "silk-sarees-banner01",
          "pearloze-edition-1-banner",
          "combo-track-pant-banners",
          "hero-banner-2",
          "silk-sarees-banner",
          "hero-banner",
          "diwali-banner",
          "sunshine-memory-hero-banner-02",
          "summer-collection-banner",
        ]),
      },
      {
        kind: "grid",
        columns: 4,
        title: "2. Mobile Banners",
        items: folder("web/mobile", ["peplum-top", "basic-essentials", "04", "street-wear"]),
      },
      {
        kind: "sites",
        title: "3. Website Designs",
        // Same order as the design. Fregor comes from Figma (it is not in the Drive folder).
        items: [
          { src: "/work/web/sites/fregor-website.jpg", alt: "Fregor website", w: 735, h: 4096 },
          ...folder("web/sites", ["thedarte-websit", "label-pvr-website"]),
        ],
      },
    ],
  },
];

export const aiSection = {
  id: "ai",
  title: ["AI - Video", "Creatives"],
  logos: [
    { src: asset("ai/logos", "higgsfield-logo-png").f, alt: "Higgsfield", x: 661.5, y: 176.5, size: 117, rotate: -16.9 },
    { src: asset("ai/logos", "heygen-logo").f, alt: "HeyGen", x: 124, y: 430, size: 158, rotate: 0 },
    { src: asset("ai/logos", "elevenlabs-logo").f, alt: "ElevenLabs", x: 1176.5, y: 466.5, size: 117, rotate: 21.76 },
    { src: asset("ai/logos", "claude-logo-png").f, alt: "Claude", x: 661, y: 754, size: 117, rotate: -24 },
  ],
  videos: folder("ai/videos"),
};

export const contact = {
  heading: ["Let’s Start", "Something"],
  image: asset("contact", "footer-image").f,
  thanks: "Thanks for Watching!",
};

export const aboutImage = asset("profile", "kadir-about-me");
