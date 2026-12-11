/**
 * All site text, Google Drive folder configuration, and work categories live here.
 *
 * Assets are automatically synced from the public Google Drive folder (`driveConfig.rootFolderId`),
 * with support for local `/public` overrides if ever needed.
 */

export type CarouselSlide = {
  id: string;
  title: string;
  src: string;
  fullSrc: string;
  driveUrl: string;
};

export type WorkItem = {
  id: string;
  title: string;
  group?: string;
  kind?: "image" | "video" | "carousel";
  src?: string;
  fullSrc?: string;
  /** Embeddable Google Drive player URL (`https://drive.google.com/file/d/<ID>/preview`) */
  videoPreviewUrl?: string;
  /** Optional direct `.mp4` path if hosted in `/public` */
  video?: string;
  /** Slides when `kind === "carousel"` */
  slides?: CarouselSlide[];
  /** Direct link to view the asset or folder in Google Drive */
  driveUrl?: string;
  /** Optional external link */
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
  /** Initial number of items shown before expanding */
  initialLimit: number;
  /** Direct link to this category's Google Drive folder */
  driveFolderUrl?: string;
  items: WorkItem[];
};

export const driveConfig = {
  rootFolderId: "1BEE-x5SMcM17RK1CM1T1z2xSYV5KTzYU",
  rootUrl:
    "https://drive.google.com/drive/folders/1BEE-x5SMcM17RK1CM1T1z2xSYV5KTzYU?usp=sharing",
  subfolders: {
    adStatics: "1YASYf7HY5RkbFAMqa42dM31fiNgOSQ9l",
    adVideos: "1phjBNk0BTrMc12lmEwBfJYkQvAaiKXxq",
    designs: "1auEP10sUOLP7s5nWZCti6rXmzyUHRqGg",
    banners: "1woH3KEE_ZCUBos1tQ-NX9QgBctcxYdyq",
    sm: "1g-f3RMYA6IkD-B-AfOMRqClntQujSI8P",
    smVideos: "1VL2SO0if7-2rsAJbzEW2t_x_tz3apd4a",
  },
} as const;

export const profile = {
  name: "Kadirvel",
  kicker: "Creative Presentation",
  date: "Dec 2026",
  roles: ["Graphic Designer", "Video Editor", "Fashion Creatives"],
  email: "kadirvel4860@gmail.com",
  phone: "+91 8523918046",
  location: "Tiruppur, India",
  photo: "/photo.jpg",
  /** Optional local override for the closing contact visual; defaults to featured Drive work */
  contactImage: "",
};

/** Add social profile URLs when ready; Drive link is active right away. */
export const socials = [
  { label: "Behance", href: "" },
  { label: "Instagram", href: "" },
  { label: "LinkedIn", href: "" },
  { label: "Google Drive", href: driveConfig.rootUrl },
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
  summary:
    "I use them across design, editing and creative exploration, from a first concept to the final export.",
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

const placeholders = (prefix: string, ...titles: string[]): WorkItem[] =>
  titles.map((title, index) => ({
    id: `${prefix}-${index + 1}`,
    title,
  }));

export const work: WorkCategory[] = [
  {
    id: "social-media",
    title: ["Social", "Media."],
    label: "Social Media.",
    description: "Fashion posters, collection launches, offers and festive creatives.",
    ratio: "4 / 5",
    columns: 4,
    initialLimit: 8,
    driveFolderUrl: `https://drive.google.com/drive/folders/${driveConfig.subfolders.sm}?usp=sharing`,
    items: placeholders("sm", "Poster 01", "Poster 02", "Poster 03", "Poster 04"),
  },
  {
    id: "ad-creatives",
    title: ["Ad", "Creatives."],
    label: "Ad Creatives.",
    description: "Sales-driven ad layouts built to stop the scroll and push the product.",
    ratio: "4 / 5",
    columns: 3,
    initialLimit: 6,
    driveFolderUrl: `https://drive.google.com/drive/folders/${driveConfig.subfolders.adStatics}?usp=sharing`,
    items: placeholders("ad", "Ad creative 01", "Ad creative 02", "Ad creative 03"),
  },
  {
    id: "website-banners",
    title: ["Website &", "Banners."],
    label: "Website & Banners.",
    description: "Web layouts and homepage banners for fashion and apparel brands.",
    ratio: "16 / 10",
    columns: 3,
    initialLimit: 6,
    driveFolderUrl: `https://drive.google.com/drive/folders/${driveConfig.subfolders.banners}?usp=sharing`,
    items: placeholders("web", "Website design", "Banner 01", "Banner 02"),
  },
  {
    id: "ai-visuals",
    title: ["AI Images", "& Videos."],
    label: "AI Images & Videos.",
    description:
      "AI-generated model shoots, product visuals and videos with Higgsfield, HeyGen and ElevenLabs.",
    ratio: "4 / 5",
    columns: 3,
    initialLimit: 6,
    driveFolderUrl: driveConfig.rootUrl,
    items: placeholders("ai", "AI image 01", "AI image 02", "AI video / still"),
  },
  {
    id: "reels",
    title: ["Reels."],
    label: "Reels.",
    description: "Short-form fashion reels: cuts, transitions and rhythm made for Instagram.",
    ratio: "9 / 16",
    columns: 4,
    initialLimit: 8,
    driveFolderUrl: `https://drive.google.com/drive/folders/${driveConfig.subfolders.smVideos}?usp=sharing`,
    items: placeholders("reel", "Reel 01", "Reel 02", "Reel 03", "Reel 04"),
  },
];
