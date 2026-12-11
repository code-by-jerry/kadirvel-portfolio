import { cacheLife, cacheTag } from "next/cache";
import {
  type CarouselSlide,
  driveConfig,
  type WorkCategory,
  type WorkItem,
  work as baseWork,
} from "@/content/portfolio";

type DriveNode =
  | {
      type: "folder";
      id: string;
      title: string;
      href: string;
      children: DriveNode[];
    }
  | {
      type: "file";
      id: string;
      title: string;
      href: string;
      mimeType: string;
    };

export type PortfolioDriveData = {
  categories: WorkCategory[];
  featuredVisual: {
    src: string;
    title: string;
    subtitle: string;
    driveUrl: string;
  };
  totalAssets: number;
  syncedLive: boolean;
};

export function driveThumbUrl(fileId: string, width = 1200): string {
  return `https://lh3.googleusercontent.com/d/${fileId}=w${width}`;
}

export function driveFileUrl(fileId: string): string {
  return `https://drive.google.com/file/d/${fileId}/view?usp=sharing`;
}

export function driveFolderUrl(folderId: string): string {
  return `https://drive.google.com/drive/folders/${folderId}?usp=sharing`;
}

export function drivePreviewUrl(fileId: string): string {
  return `https://drive.google.com/file/d/${fileId}/preview`;
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'");
}

const KNOWN_TITLE_OVERRIDES: Record<string, string> = {
  "1xtsovXPqVlzoOiPQ9ZInPAuIMH4qqVl6": "The Acid Tee Era",
  "1fp0CJlNLmQs6mwOtjY6Yns533QGK4kgr": "D2C Brands Strategy Reel",
  "19qviuM3UYQRets2apKCylNL348EOD98b": "True Classic — AI Storefront Reel",
  "1hnZM0gxc1Sd7aYn3w-b0c6fhZDMoa2aQ": "Founder Podcast Edit",
  "1DE9mnVKNjP5hQx8N1CzyqNEYdNAArrHN": "AI Social Showcase — A3 S4",
  "1I4PkNylN9xDLik6cNIezmcRBGV4PlJRS": "Performance Ad Reel — A6 S3",
};

function cleanTitle(rawTitle: string, id?: string, fallbackPrefix?: string): string {
  if (id && KNOWN_TITLE_OVERRIDES[id]) {
    return KNOWN_TITLE_OVERRIDES[id];
  }

  let stem = rawTitle.replace(/\.[a-z0-9]{2,4}$/i, "").trim();

  // Friendly formatting for Premiere / AE timestamped sequence exports
  const seqMatch = stem.match(/^Sequence\s*(\d+).*?(\d{4}-\d{2}-\d{2})/i);
  if (seqMatch) {
    return `Editorial Reel ${seqMatch[1]} (${seqMatch[2]})`;
  }

  // Strip trailing "_Instagram" or "-Instagram 01" tags for cleaner display
  stem = stem
    .replace(/[\s_-]*Instagram(\s*\d+)?$/i, "")
    .replace(/\bbanner$/i, "")
    .replace(/_/g, " ")
    .replace(/\s*-\s*/g, " — ")
    .replace(/\s+/g, " ")
    .trim();

  // Pure numeric filenames like "01", "02" get a descriptive prefix
  if (/^\d+$/.test(stem)) {
    return fallbackPrefix ? `${fallbackPrefix} ${stem.padStart(2, "0")}` : `Creative ${stem}`;
  }

  // Title-case ALL CAPS or all lowercase names while preserving acronyms like AI, SM, D2C
  const words = stem.split(" ");
  return words
    .map((word) => {
      if (word === "—" || word === "&") return word;
      if (/^(AI|D2C|SM|UI|UX|HD)$/i.test(word)) return word.toUpperCase();
      if (/^[A-Z0-9]+$/.test(word) && word.length <= 2) return word;
      const lower = word.toLowerCase();
      return lower.replace(/(^|[(])([a-z])/g, (_, p1: string, p2: string) => p1 + p2.toUpperCase());
    })
    .join(" ");
}

function normalizeStem(filename: string): string {
  return filename
    .replace(/\.[a-z0-9]{2,4}$/i, "")
    .trim()
    .toLowerCase();
}

function isVideoFile(file: { title: string; mimeType: string }): boolean {
  return (
    file.mimeType.startsWith("video/") || /\.(mp4|mov|webm|m4v)$/i.test(file.title)
  );
}

function isImageOrPsdFile(file: { title: string; mimeType: string }): boolean {
  if (isVideoFile(file)) return false;
  return (
    file.mimeType.startsWith("image/") ||
    /\.(jpe?g|png|webp|gif|avif|psd)$/i.test(file.title)
  );
}

async function fetchFolderEntries(folderId: string): Promise<
  Array<{
    id: string;
    href: string;
    title: string;
    mimeType: string;
    isFolder: boolean;
  }>
> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const res = await fetch(
      `https://drive.google.com/embeddedfolderview?id=${encodeURIComponent(folderId)}#list`,
      {
        signal: controller.signal,
        headers: {
          "User-Agent":
            "Mozilla/5.0 (compatible; KadirvelPortfolio/1.0; +https://vercel.com)",
        },
      },
    );
    if (!res.ok) {
      throw new Error(`Drive folder ${folderId} responded with ${res.status}`);
    }
    const html = await res.text();
    const blocks = html.split('<div class="flip-entry"').slice(1);
    const parsed: Array<{
      id: string;
      href: string;
      title: string;
      mimeType: string;
      isFolder: boolean;
    }> = [];

    for (const block of blocks) {
      const idMatch = block.match(/id="entry-([^"]+)"/);
      const hrefMatch = block.match(/<a href="([^"]+)"/);
      const titleMatch = block.match(/<div class="flip-entry-title">([^<]+)<\/div>/);
      if (!idMatch || !hrefMatch || !titleMatch) continue;

      const title = decodeHtmlEntities(titleMatch[1].trim());
      // Skip macOS AppleDouble resource-fork files (`._*`) and dotfiles (`.DS_Store`)
      if (!title || title.startsWith(".") || title.startsWith("._")) continue;

      const mimeMatch = block.match(
        /drive-thirdparty\.googleusercontent\.com\/\d+\/type\/([^"]+)/,
      );
      const href = decodeHtmlEntities(hrefMatch[1]);
      const isFolder = href.includes("/folders/");

      parsed.push({
        id: idMatch[1],
        href,
        title,
        mimeType: mimeMatch ? decodeURIComponent(mimeMatch[1]) : "",
        isFolder,
      });
    }

    return parsed;
  } finally {
    clearTimeout(timeout);
  }
}

async function crawlDriveFolder(folderId: string, depth = 0): Promise<DriveNode[]> {
  if (depth > 3) return [];
  const entries = await fetchFolderEntries(folderId);

  // Identify raster image stems so duplicate `.psd` source files in the same folder are skipped
  const rasterStems = new Set(
    entries
      .filter(
        (e) =>
          !e.isFolder &&
          /\.(jpe?g|png|webp|avif)$/i.test(e.title),
      )
      .map((e) => normalizeStem(e.title)),
  );

  const filtered = entries.filter((e) => {
    if (e.isFolder) return true;
    const isPsd =
      e.mimeType.includes("photoshop") ||
      /\.psd$/i.test(e.title) ||
      (!/\.[a-z0-9]{2,4}$/i.test(e.title) && e.mimeType.includes("photoshop"));
    if (isPsd && rasterStems.has(normalizeStem(e.title))) {
      return false;
    }
    return true;
  });

  const nodes = await Promise.all(
    filtered.map(async (entry): Promise<DriveNode> => {
      if (entry.isFolder) {
        const children = await crawlDriveFolder(entry.id, depth + 1);
        return {
          type: "folder",
          id: entry.id,
          title: entry.title,
          href: driveFolderUrl(entry.id),
          children,
        };
      }
      return {
        type: "file",
        id: entry.id,
        title: entry.title,
        href: driveFileUrl(entry.id),
        mimeType: entry.mimeType,
      };
    }),
  );

  return nodes;
}

function fileToWorkItem(
  file: Extract<DriveNode, { type: "file" }>,
  options: { group?: string; fallbackPrefix?: string } = {},
): WorkItem | null {
  const title = cleanTitle(file.title, file.id, options.fallbackPrefix);

  if (isVideoFile(file)) {
    return {
      id: file.id,
      title,
      group: options.group,
      kind: "video",
      src: driveThumbUrl(file.id, 1000),
      fullSrc: driveThumbUrl(file.id, 1600),
      videoPreviewUrl: drivePreviewUrl(file.id),
      driveUrl: driveFileUrl(file.id),
    };
  }

  if (isImageOrPsdFile(file)) {
    return {
      id: file.id,
      title,
      group: options.group,
      kind: "image",
      src: driveThumbUrl(file.id, 1000),
      fullSrc: driveThumbUrl(file.id, 2000),
      driveUrl: driveFileUrl(file.id),
    };
  }

  return null;
}

function folderToCarouselItem(
  folder: Extract<DriveNode, { type: "folder" }>,
  group = "Carousels",
): WorkItem | null {
  const imageFiles = folder.children.filter(
    (child): child is Extract<DriveNode, { type: "file" }> =>
      child.type === "file" && isImageOrPsdFile(child),
  );
  if (imageFiles.length === 0) return null;

  const slides: CarouselSlide[] = imageFiles.map((img, idx) => ({
    id: img.id,
    title: `${cleanTitle(folder.title)} — Slide ${String(idx + 1).padStart(2, "0")}`,
    src: driveThumbUrl(img.id, 1000),
    fullSrc: driveThumbUrl(img.id, 2000),
    driveUrl: driveFileUrl(img.id),
  }));

  return {
    id: folder.id,
    title: cleanTitle(folder.title),
    group,
    kind: "carousel",
    src: slides[0].src,
    fullSrc: slides[0].fullSrc,
    slides,
    driveUrl: driveFolderUrl(folder.id),
  };
}

function collectItemsFromFolder(
  folder: Extract<DriveNode, { type: "folder" }>,
  options: {
    defaultGroup?: string;
    fallbackPrefix?: string;
    excludeAi?: boolean;
  } = {},
): WorkItem[] {
  const items: WorkItem[] = [];

  for (const child of folder.children) {
    if (child.type === "file") {
      if (options.excludeAi && /\bai\s*employees?\b/i.test(child.title)) {
        continue;
      }
      const item = fileToWorkItem(child, {
        group: options.defaultGroup,
        fallbackPrefix: options.fallbackPrefix,
      });
      if (item) items.push(item);
    } else if (child.type === "folder") {
      if (/^carousels?$/i.test(child.title)) {
        for (const sub of child.children) {
          if (sub.type === "folder") {
            const carousel = folderToCarouselItem(sub, "Carousels");
            if (carousel) items.push(carousel);
          } else if (sub.type === "file") {
            const item = fileToWorkItem(sub, {
              group: "Carousels",
              fallbackPrefix: "Carousel",
            });
            if (item) items.push(item);
          }
        }
      } else {
        const subGroup = cleanTitle(child.title);
        items.push(
          ...collectItemsFromFolder(child, {
            defaultGroup: subGroup,
            fallbackPrefix: subGroup,
            excludeAi: options.excludeAi,
          }),
        );
      }
    }
  }

  return items;
}

function collectAllFiles(nodes: DriveNode[]): Array<Extract<DriveNode, { type: "file" }>> {
  const files: Array<Extract<DriveNode, { type: "file" }>> = [];
  for (const node of nodes) {
    if (node.type === "file") {
      files.push(node);
    } else {
      files.push(...collectAllFiles(node.children));
    }
  }
  return files;
}

/** Prioritize named campaign visuals ahead of generic numbered `Creative 01` files */
function prioritizeNamedCreatives(items: WorkItem[]): WorkItem[] {
  return [...items].sort((a, b) => {
    const aGeneric = /^(Ad Static|Banner|Poster|Creative)\s+\d+$/i.test(a.title) ? 1 : 0;
    const bGeneric = /^(Ad Static|Banner|Poster|Creative)\s+\d+$/i.test(b.title) ? 1 : 0;
    if (aGeneric !== bGeneric) return aGeneric - bGeneric;
    return 0;
  });
}

/**
 * Fallback snapshot using Kadirvel's verified Google Drive file IDs,
 * ensuring the portfolio renders cleanly even if Google Drive rate-limits a build/runtime request.
 */
function buildFallbackCategories(): PortfolioDriveData {
  const mkImg = (id: string, title: string, group?: string): WorkItem => ({
    id,
    title,
    group,
    kind: "image",
    src: driveThumbUrl(id, 1000),
    fullSrc: driveThumbUrl(id, 2000),
    driveUrl: driveFileUrl(id),
  });

  const mkVid = (id: string, title: string, group?: string): WorkItem => ({
    id,
    title,
    group,
    kind: "video",
    src: driveThumbUrl(id, 1000),
    fullSrc: driveThumbUrl(id, 1600),
    videoPreviewUrl: drivePreviewUrl(id),
    driveUrl: driveFileUrl(id),
  });

  const fallbackByCategory: Record<string, WorkItem[]> = {
    "social-media": [
      mkImg("1xtsovXPqVlzoOiPQ9ZInPAuIMH4qqVl6", "The Acid Tee Era", "Posters"),
      {
        id: "1abBg7NlV1iveoRdxEiEuvoeBTU8sTjnF",
        title: "Acid Wash Tees",
        group: "Carousels",
        kind: "carousel",
        src: driveThumbUrl("1EVTq8gxqxG7ss21sgighFJXjKRJJRvsA", 1000),
        fullSrc: driveThumbUrl("1EVTq8gxqxG7ss21sgighFJXjKRJJRvsA", 2000),
        driveUrl: driveFolderUrl("1abBg7NlV1iveoRdxEiEuvoeBTU8sTjnF"),
        slides: [
          "1EVTq8gxqxG7ss21sgighFJXjKRJJRvsA",
          "1cUUk3DTJQkp27VxO5hZGtjin9zSsDKE3",
          "1RHNyrZiH62Q1kzrLZGP1AJWkYXlt3kzY",
          "11qflvy0yuVLKRPn4iaPcusDLsUUi6P4X",
          "1Y2yEeDsfjDDPsHAQzavepKphy69Dwifp",
          "1FPM7NUoXL6tvlmiptl95W3IvYLwty_mI",
        ].map((sid, idx) => ({
          id: sid,
          title: `Acid Wash Tees — Slide 0${idx + 1}`,
          src: driveThumbUrl(sid, 1000),
          fullSrc: driveThumbUrl(sid, 2000),
          driveUrl: driveFileUrl(sid),
        })),
      },
      mkImg("1hkGmPWEFVq9yd8cq2vrpllaxJb9oxY6x", "Good Fabric Will Not Save You", "Thumbnails"),
      mkImg("1tgjFscEML86xonrOG8CTS0myAOFfsLXI", "1000 Messages", "Thumbnails"),
      mkImg("1-0jl2GEcFeMAA_EitfTfxlaBWGnQsWNv", "Instagram Plus", "Thumbnails"),
      mkImg("1OmYBUnqHmpmO7IB0EgBw_jsyrM6DiHxD", "Amazon Abdul", "Thumbnails"),
      mkImg("1Ew1PAK22UqhbCYmYnyRzC5ReiT9Kuoh3", "Free Claude Credits", "Thumbnails"),
      mkImg("1LhTcbi8uNh3DXhwThJE3LB28vH5_VAC7", "Melody Thumbnail", "Thumbnails"),
    ],
    "ad-creatives": [
      mkImg("136fntv1i2QnxUC72u0xlDfr9fJ-u2aNh", "Vihaag — Ad Static 01", "Ad Statics"),
      mkImg("19rFaO3s_jglQOGFzZ2THTuPmb1gPBThi", "Vihaag — Ad Static 02", "Ad Statics"),
      mkImg("1fUvUC49ZLONkPmtdTfE-mu7ZTbr-tfOU", "Vihaag — Ad Static 03", "Ad Statics"),
      mkImg("1-95sz-Yj96AU61HUK6w8_joqb_mLedmG", "Vihaag — Ad Static 04", "Ad Statics"),
      mkImg("1mAjtlwbkCxmoxDmc4UwOQNMTzWQdTUg0", "Vihaag — Ad Static 05", "Ad Statics"),
      mkImg("1D7qIq3gx133-Rc2dqY-sI7UX0nX5rroa", "Vihaag — Ad Static 06", "Ad Statics"),
      mkVid("1DE9mnVKNjP5hQx8N1CzyqNEYdNAArrHN", "AI Social Showcase — A3 S4", "Ad Videos"),
      mkVid("1I4PkNylN9xDLik6cNIezmcRBGV4PlJRS", "Performance Ad Reel — A6 S3", "Ad Videos"),
    ],
    "website-banners": [
      mkImg("1QaoEVWt5A7zHd8tWp1S-QguEr7wh9tdD", "Hero Banner", "Banners"),
      mkImg("1eNV75pvrss98Gy7WWZMKc56WgFjDZmyZ", "Silk Stories — Grand Launch", "Banners"),
      mkImg("1k3vOdP_OC3-HxU3k8WrHi8ZqdVYAdUsk", "Catch The Wave Luxury", "Banners"),
      mkImg("1_XS3UR1lU-rp-bzZ8_jX_kq0GwKXaJD9", "Black Friday Sale Offer", "Banners"),
      mkImg("1E_8mfpV9OLD6HNy8S7iCSY1-dDybD9zM", "Pearloze — Edition 1", "Banners"),
      mkImg("1NNMfssox_mYWfb6Gd8I-gXIwpBgljJ2j", "Street Wear", "Banners"),
      mkImg("1Qfaew_cksrTJdz4egwbeCpygt0mHfTlR", "Baggy Jeans", "Banners"),
      mkImg("1tT2Fwq6bLgZ2Bkux3rhK-ogl18z7Ztpn", "Basic Essentials", "Banners"),
      mkImg("1M6p93EK1uHWnwbDgLce0TmwHZW4fUYka", "Womens — Flash On", "Banners"),
    ],
    "ai-visuals": [
      mkImg("1CUpu0iAjzHtfDZ3y9-SZw0wuNeQW9-ix", "AI Employees 01", "AI Visuals"),
      mkImg("1itFgWTc_yB9qJwin7Cc5hi91DtOSHBnh", "AI Employees 02", "AI Visuals"),
      mkImg("1rfbHxLxjCgzI9Vzsg7U42rvbClMsepXr", "AI Employee 05", "AI Visuals"),
      mkImg("1CvtMPbFnT5msH5Hg1RHVL0FzYhdVRFOU", "AI Employee 06", "AI Visuals"),
      mkVid("19qviuM3UYQRets2apKCylNL348EOD98b", "True Classic — AI Storefront Reel", "AI Videos"),
      mkVid("1x3oBg4OUwe8PBPVSuLe35-hajV3dgtLm", "Griffin AI", "AI Videos"),
    ],
    reels: [
      mkVid("1tU8gHkvodh6Lo_XTKmy-Q2vwfQIbUCB0", "Fable 5 Returns", "Instagram Reels"),
      mkVid("1cOPUjzE6OK6I-mqgBnUp8dzkBm69u4Yz", "Canva Breaking News", "Instagram Reels"),
      mkVid("1fp0CJlNLmQs6mwOtjY6Yns533QGK4kgr", "D2C Brands Strategy Reel", "Instagram Reels"),
      mkVid("19qviuM3UYQRets2apKCylNL348EOD98b", "True Classic — AI Storefront Reel", "Instagram Reels"),
      mkVid("1hnZM0gxc1Sd7aYn3w-b0c6fhZDMoa2aQ", "Founder Podcast Edit", "Instagram Reels"),
      mkVid("1x3oBg4OUwe8PBPVSuLe35-hajV3dgtLm", "Griffin AI", "Instagram Reels"),
      mkVid("1DE9mnVKNjP5hQx8N1CzyqNEYdNAArrHN", "AI Social Showcase — A3 S4", "Ad Reels"),
      mkVid("1I4PkNylN9xDLik6cNIezmcRBGV4PlJRS", "Performance Ad Reel — A6 S3", "Ad Reels"),
    ],
  };

  const categories = baseWork.map((cat) => ({
    ...cat,
    items: fallbackByCategory[cat.id] ?? cat.items,
  }));

  const totalAssets = categories.reduce((sum, c) => sum + c.items.length, 0);

  return {
    categories,
    featuredVisual: {
      src: driveThumbUrl("1xtsovXPqVlzoOiPQ9ZInPAuIMH4qqVl6", 1400),
      title: "The Acid Tee Era",
      subtitle: "Featured Fashion Creative",
      driveUrl: driveFileUrl("1xtsovXPqVlzoOiPQ9ZInPAuIMH4qqVl6"),
    },
    totalAssets,
    syncedLive: false,
  };
}

export async function getPortfolioWork(): Promise<PortfolioDriveData> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 300, expire: 86400 });
  cacheTag("google-drive-portfolio");

  try {
    const rootNodes = await crawlDriveFolder(driveConfig.rootFolderId);
    const rootFolders = rootNodes.filter(
      (n): n is Extract<DriveNode, { type: "folder" }> => n.type === "folder",
    );

    if (rootFolders.length === 0) {
      return buildFallbackCategories();
    }

    const findFolders = (pattern: RegExp) =>
      rootFolders.filter((f) => pattern.test(f.title.trim()));

    // 1. Social Media (`SM` or `Social Media`)
    const smFolders = findFolders(/^(sm|social\s*media|posters?)$/i);
    const smItems: WorkItem[] = [];
    for (const folder of smFolders) {
      // Put root posters & carousels ahead of thumbnails
      const rootAndCarousels: DriveNode[] = [];
      const others: DriveNode[] = [];
      for (const child of folder.children) {
        if (child.type === "file" || /^carousels?$/i.test(child.title)) {
          rootAndCarousels.push(child);
        } else {
          others.push(child);
        }
      }
      smItems.push(
        ...collectItemsFromFolder(
          { ...folder, children: [...rootAndCarousels, ...others] },
          { defaultGroup: "Posters", fallbackPrefix: "Social Poster" },
        ),
      );
    }

    // 2. Ad Creatives (`Ad statics` + `Ad videos`)
    const adStaticFolders = findFolders(/^ad\s*(statics?|creatives?)$/i);
    const adVideoFolders = findFolders(/^ad\s*videos?$/i);
    let adItems: WorkItem[] = [];
    for (const folder of adStaticFolders) {
      adItems.push(
        ...collectItemsFromFolder(folder, {
          defaultGroup: "Ad Statics",
          fallbackPrefix: "Ad Static",
          excludeAi: true,
        }),
      );
    }
    adItems = prioritizeNamedCreatives(adItems);
    for (const folder of adVideoFolders) {
      adItems.push(
        ...collectItemsFromFolder(folder, {
          defaultGroup: "Ad Videos",
          fallbackPrefix: "Ad Video",
        }),
      );
    }

    // 3. Website & Banners (`Designs` / `Banners` / `Website`)
    const designFolders = findFolders(/^(designs?|banners?|website.*|web.*)$/i);
    let bannerItems: WorkItem[] = [];
    for (const folder of designFolders) {
      bannerItems.push(
        ...collectItemsFromFolder(folder, {
          defaultGroup: "Banners",
          fallbackPrefix: "Banner",
        }),
      );
    }
    bannerItems = prioritizeNamedCreatives(bannerItems);

    // 4. AI Images & Videos (dedicated `AI*` folder if created, plus AI-tagged assets across Drive)
    const aiFolders = findFolders(/^(ai|ai\s*(images?|videos?|visuals?)).*$/i);
    const aiItems: WorkItem[] = [];
    const seenAiIds = new Set<string>();
    for (const folder of aiFolders) {
      for (const item of collectItemsFromFolder(folder, {
        defaultGroup: "AI Visuals",
        fallbackPrefix: "AI Visual",
      })) {
        if (!seenAiIds.has(item.id)) {
          seenAiIds.add(item.id);
          aiItems.push(item);
        }
      }
    }

    const allFiles = collectAllFiles(rootNodes);
    for (const file of allFiles) {
      const isAiNamed =
        /(\bai\b|higgsfield|heygen|elevenlabs)/i.test(file.title) ||
        file.id === "19qviuM3UYQRets2apKCylNL348EOD98b" ||
        file.id === "1DE9mnVKNjP5hQx8N1CzyqNEYdNAArrHN";
      if (!isAiNamed || seenAiIds.has(file.id)) continue;

      const item = fileToWorkItem(file, {
        group: isVideoFile(file) ? "AI Videos" : "AI Visuals",
        fallbackPrefix: "AI Visual",
      });
      if (item) {
        seenAiIds.add(item.id);
        aiItems.push(item);
      }
    }

    // 5. Reels (`SM Videos` / `Reels` + `Ad videos`)
    const reelFolders = findFolders(/^(sm\s*videos?|reels?)$/i);
    const reelItems: WorkItem[] = [];
    const seenReelIds = new Set<string>();
    for (const folder of reelFolders) {
      for (const item of collectItemsFromFolder(folder, {
        defaultGroup: "Instagram Reels",
        fallbackPrefix: "Reel",
      })) {
        if (!seenReelIds.has(item.id)) {
          seenReelIds.add(item.id);
          reelItems.push(item);
        }
      }
    }
    for (const folder of adVideoFolders) {
      for (const item of collectItemsFromFolder(folder, {
        defaultGroup: "Ad Reels",
        fallbackPrefix: "Ad Reel",
      })) {
        if (!seenReelIds.has(item.id)) {
          seenReelIds.add(item.id);
          reelItems.push(item);
        }
      }
    }

    // Put vibrant cover reels ahead of dark-frame intro reels
    reelItems.sort((a, b) => {
      const aDark = a.id === "1x3oBg4OUwe8PBPVSuLe35-hajV3dgtLm" ? 1 : 0;
      const bDark = b.id === "1x3oBg4OUwe8PBPVSuLe35-hajV3dgtLm" ? 1 : 0;
      return aDark - bDark;
    });

    const fallback = buildFallbackCategories();
    const fallbackMap = new Map(fallback.categories.map((c) => [c.id, c.items]));

    const mappedById: Record<string, { items: WorkItem[]; folderUrl?: string }> = {
      "social-media": {
        items: smItems,
        folderUrl: smFolders[0] ? driveFolderUrl(smFolders[0].id) : undefined,
      },
      "ad-creatives": {
        items: adItems,
        folderUrl: adStaticFolders[0] ? driveFolderUrl(adStaticFolders[0].id) : undefined,
      },
      "website-banners": {
        items: bannerItems,
        folderUrl: designFolders[0] ? driveFolderUrl(designFolders[0].id) : undefined,
      },
      "ai-visuals": {
        items: aiItems,
        folderUrl: aiFolders[0]
          ? driveFolderUrl(aiFolders[0].id)
          : driveConfig.rootUrl,
      },
      reels: {
        items: reelItems,
        folderUrl: reelFolders[0] ? driveFolderUrl(reelFolders[0].id) : undefined,
      },
    };

    const categories: WorkCategory[] = baseWork.map((cat) => {
      const live = mappedById[cat.id];
      const items =
        live && live.items.length > 0
          ? live.items
          : (fallbackMap.get(cat.id) ?? cat.items);
      return {
        ...cat,
        driveFolderUrl: live?.folderUrl ?? cat.driveFolderUrl,
        items,
      };
    });

    const featuredCandidate =
      smItems.find((item) => item.kind === "image") ??
      adItems.find((item) => item.kind === "image");

    const featuredVisual = featuredCandidate?.src
      ? {
          src: featuredCandidate.fullSrc ?? featuredCandidate.src,
          title: featuredCandidate.title,
          subtitle: "Featured Creative · Google Drive",
          driveUrl: featuredCandidate.driveUrl ?? driveConfig.rootUrl,
        }
      : fallback.featuredVisual;

    const totalAssets = allFiles.length;

    return {
      categories,
      featuredVisual,
      totalAssets,
      syncedLive: true,
    };
  } catch {
    return buildFallbackCategories();
  }
}
