"use client";

import type { ImageLoaderProps } from "next/image";

export function isDriveCdnUrl(src?: string): boolean {
  return Boolean(src && src.startsWith("https://lh3.googleusercontent.com/d/"));
}

export function driveImageLoader({ src, width }: ImageLoaderProps): string {
  const base = src.replace(/=w\d+$/, "");
  const clamped = Math.max(360, Math.min(width, 2000));
  return `${base}=w${clamped}`;
}
