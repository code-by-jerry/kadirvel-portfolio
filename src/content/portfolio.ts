/**
 * All site text and work lives here.
 *
 * To replace a placeholder, put the file in /public and add its path:
 *   { title: "Poster 01", src: "/work/social/poster-01.jpg" }
 * Reels / videos: add `video: "/work/reels/reel-01.mp4"` (src = thumbnail),
 * or `href: "https://www.instagram.com/reel/..."` to open it in a new tab.
 */

export type WorkItem = {
  title: string;
  src?: string;
  video?: string;
  href?: string;
};

export type WorkCategory = {
  id: string;
  title: [string, string?];
  label: string;
  description: string;
  /** CSS aspect-ratio of every tile in this gallery */
  ratio: string;
  columns: 3 | 4;
  items: WorkItem[];
};

export const profile = {
  name: "Kadirvel",
  kicker: "Creative Presentation",
  date: "Dec 2026",
  roles: ["Graphic Designer", "Video Editor", "Fashion Creatives"],
  email: "kadirvel4860@gmail.com",
  phone: "+91 8523918046",
  location: "Tiruppur, India",
  /** e.g. "/photo.jpg" */
  photo: "",
  /** Photo or best piece shown beside the contact details */
  contactImage: "",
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

export const tools = {
  design: ["Photoshop", "Illustrator", "Premiere Pro", "Canva", "Adobe Express"],
  ai: ["Higgsfield", "HeyGen", "ElevenLabs"],
};

export const experience = [
  {
    period: "2024 / Present",
    role: "Jr. Creative Designer",
    company: "WePix Digital Media",
    summary: "Fashion-niche creatives: social posters, ads, banners and reels.",
  },
];

export const impact = {
  company: "WePix Digital Media",
  list: [
    "social media posters",
    "ad creatives",
    "website designs",
    "website banners",
    "reels",
    "AI images and videos",
  ],
};

const placeholders = (...titles: string[]): WorkItem[] =>
  titles.map((title) => ({ title }));

export const work: WorkCategory[] = [
  {
    id: "social-media",
    title: ["Social", "Media."],
    label: "Social Media.",
    description: "Fashion posters, collection launches, offers and festive creatives.",
    ratio: "4 / 5",
    columns: 4,
    items: placeholders("Poster 01", "Poster 02", "Poster 03", "Poster 04"),
  },
  {
    id: "ad-creatives",
    title: ["Ad", "Creatives."],
    label: "Ad Creatives.",
    description: "Sales-driven ad layouts built to stop the scroll and push the product.",
    ratio: "1 / 1",
    columns: 3,
    items: placeholders("Ad creative 01", "Ad creative 02", "Ad creative 03"),
  },
  {
    id: "website-banners",
    title: ["Website &", "Banners."],
    label: "Website & Banners.",
    description: "Web layouts and homepage banners for fashion and apparel brands.",
    ratio: "16 / 10",
    columns: 3,
    items: placeholders("Website design", "Banner 01", "Banner 02"),
  },
  {
    id: "ai-visuals",
    title: ["AI Images", "& Videos."],
    label: "AI Images & Videos.",
    description:
      "AI-generated model shoots, product visuals and videos with Higgsfield, HeyGen and ElevenLabs.",
    ratio: "4 / 5",
    columns: 3,
    items: placeholders("AI image 01", "AI image 02", "AI video / still"),
  },
  {
    id: "reels",
    title: ["Reels."],
    label: "Reels.",
    description: "Short-form fashion reels: cuts, transitions and rhythm made for Instagram.",
    ratio: "9 / 16",
    columns: 4,
    items: placeholders("Reel 01", "Reel 02", "Reel 03", "Reel 04"),
  },
];
