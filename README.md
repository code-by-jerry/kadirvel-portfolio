# Kadirvel — Portfolio

Creative designer & video editor portfolio built with **Next.js 16 (App Router + Cache Components)**, **TypeScript**, and **Tailwind CSS v4**.

## Quick Start

```bash
npm install
npm run dev     # local preview at http://localhost:3000
npm run build   # production build check
```

## Features

- **Editorial 13-Slide Layout:** Responsive Swiss-style presentation layout tailored for mobile, tablet, and desktop.
- **Light & Dark Theme Toggle:** Light theme by default with zero-flash theme persistence.
- **Live Google Drive Asset Sync:** Automatically fetches posters, carousels, banners, AI visuals, and playable Reels from the shared Google Drive folder configured in `src/content/portfolio.ts` (`driveConfig.rootFolderId`), cached via Next.js Cache Components (`"use cache"`).
- **Interactive Lightbox:** Supports full-resolution images, multi-slide carousels, inline Google Drive video streaming, and direct **Open in Drive** links.

## Customizing Content

All text, contact info, social links, and Google Drive folder IDs live in [`src/content/portfolio.ts`](src/content/portfolio.ts):

- **Profile Photo:** Replace `public/photo.jpg` (or update `profile.photo`).
- **Google Drive Folder:** Update `driveConfig.rootFolderId` and `driveConfig.rootUrl` (ensure the folder is shared as *Anyone with the link → Viewer*).
- **Social Links:** Fill in `Behance`, `Instagram`, and `LinkedIn` URLs in `socials`.

## Deploying on Vercel

1. Import `code-by-jerry/kadirvel-portfolio` in [Vercel](https://vercel.com/new).
2. Keep the default Next.js framework preset (`npm run build`). No special environment variables are required for public Google Drive folder syncing.
3. Click **Deploy**.

## Figma build (work in progress, uncommitted)

The page in `src/app/page.tsx` now follows the Figma file "Kadir's Portfolio" and uses local, optimised copies of the final Drive assets instead of live Drive sync:

- Text and structure: `src/content/site.ts`
- Images and videos: `public/work/**` (listed in `src/content/assets.ts`)
- Components: `src/components/portfolio/`
- Figma-sized type and spacing: `src/app/figma.css` (`--u` is one design pixel of the 1440px frames)

The earlier Drive-sync files (`src/lib/drive*.ts`, `src/content/portfolio.ts`, the old components) are still in the repo but no longer used by the page.
