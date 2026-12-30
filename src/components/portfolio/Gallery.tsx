"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { frames, type Slot } from "@/content/frames";
import type { Gallery as GalleryData } from "@/content/site";
import { u } from "@/lib/u";
import { Reveal } from "./Reveal";

function PlayBadge() {
  return (
    <span className="absolute right-1.5 bottom-1.5 flex size-8 sm:right-3 sm:bottom-3 sm:size-11 items-center justify-center rounded-full bg-white/90 text-black shadow">
      <svg viewBox="0 0 24 24" className="ml-0.5 size-4 sm:size-5" fill="currentColor" aria-hidden="true">
        <path d="M8 5v14l11-7z" />
      </svg>
    </span>
  );
}

export function Gallery({ data, id }: { data: GalleryData; id?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const items = data.items;
  const active = index === null ? null : items[index];

  function open(i: number) {
    setIndex(i);
    dialog.current?.showModal();
  }

  function step(by: number) {
    setIndex((i) => (i === null ? i : (i + by + items.length) % items.length));
  }

  // Desktop slots are filled in this order: portraits first, wide videos last.
  const order = items.map((_, i) => i);
  if (data.kind === "grid" && data.wideLandscape) {
    order.sort((a, b) => Number(items[a].w > items[a].h) - Number(items[b].w > items[b].h));
  }
  const pages = frames[data.title] ?? [];
  const before = pages.map((_, p) => pages.slice(0, p).reduce((n, f) => n + f.slots.length, 0));

  // Phones and tablets follow the same pages: images sit two to a row,
  // videos and websites swipe sideways, and a single item spans the width. Items without a desktop slot join the last row.
  const extra = order.slice(pages.reduce((n, f) => n + f.slots.length, 0));
  const lastRow = pages.map((f) => f.slots.length > 1).lastIndexOf(true);

  function card(i: number, [, , w, h]: Slot, round: boolean | undefined, full: boolean) {
    const item = items[i];
    const style = { aspectRatio: `${w} / ${h}` };
    const corner = round ? "rounded-xl" : "";
    // the phone layout is hidden on desktop, so it asks for next to nothing there
    const sizes = full
      ? "(min-width: 1024px) 1px, 92vw"
      : `(min-width: 1024px) 1px, ${item.video || data.kind === "sites" ? "80vw" : "50vw"}`;
    if (data.kind === "sites") {
      return (
        <div
          className="fg-scroll w-full overflow-y-auto bg-neutral-100 shadow-lg"
          style={style}
          role="group"
          aria-label={`${item.alt} (scrolls)`}
          tabIndex={0}
        >
          <button type="button" onClick={() => open(i)} aria-label={`View ${item.alt}`} className="block w-full">
            <Image src={item.src} alt={item.alt} width={item.w} height={item.h} quality={90} sizes={sizes} className="block h-auto w-full" />
          </button>
        </div>
      );
    }
    return (
      <button
        type="button"
        onClick={() => open(i)}
        aria-label={`${item.video ? "Play" : "View"} ${item.alt}`}
        className={`relative block w-full overflow-hidden bg-neutral-100 ${corner}`}
        style={style}
      >
        <Image src={item.src} alt={item.alt} fill quality={90} sizes={sizes} className="object-cover" />
        {item.video ? <PlayBadge /> : null}
      </button>
    );
  }

  type Card = { i: number; slot: Slot; round?: boolean };
  const groups: { full: boolean; slide: boolean; cards: Card[] }[] = [];
  pages.forEach((page, p) => {
    const ids = page.slots.map((_, s) => order[before[p] + s]).filter((i) => items[i]);
    if (p === lastRow) ids.push(...extra);
    const full = page.slots.length === 1;
    const cards = ids.map((i, s) => ({
      i,
      slot: page.slots[s] ?? page.slots[page.slots.length - 1],
      round: page.round,
    }));
    const slide = data.kind === "sites" || cards.every(({ i }) => items[i].video);
    const previous = groups[groups.length - 1];
    // rows of the same kind merge: one image grid, or one slider
    if (!full && previous && !previous.full && previous.slide === slide) previous.cards.push(...cards);
    else groups.push({ full, slide, cards });
  });

  const phone = groups.map((group, g) =>
    group.full ? (
      <div key={g}>{card(group.cards[0].i, group.cards[0].slot, group.cards[0].round, true)}</div>
    ) : group.slide ? (
      <ul key={g} className="fg-swipe">
        {group.cards.map(({ i, slot, round }) => (
          <li key={items[i].src}>{card(i, slot, round, false)}</li>
        ))}
      </ul>
    ) : (
      <ul key={g} className="grid grid-cols-2 items-center gap-3">
        {group.cards.map(({ i, slot, round }) => (
          <li
            key={items[i].src}
            className="min-w-0 last:odd:col-span-2 last:odd:mx-auto last:odd:w-[calc(50%-0.375rem)]"
          >
            {card(i, slot, round, false)}
          </li>
        ))}
      </ul>
    ),
  );

  // UI update, not in Figma yet: Figma gives each desktop banner its own page,
  // which left large gaps, so they are stacked here as one column.
  const column = (
    <div
      className="mx-auto flex w-[calc(var(--u)*1440)] flex-col"
      style={{ gap: u(24), paddingBlock: u(80), paddingInline: u(65) }}
    >
      {data.title ? <h3 className="fg-section" style={{ marginBottom: u(24) }}>{data.title}</h3> : null}
      {order.map((i, n) => {
        const item = items[i];
        const [, , w, h] = pages[Math.min(n, pages.length - 1)]?.slots[0] ?? [0, 0, item.w, item.h];
        return (
          <button
            key={item.src}
            type="button"
            onClick={() => open(i)}
            aria-label={`View ${item.alt}`}
            className="group relative block w-full cursor-pointer overflow-hidden"
            style={{ aspectRatio: `${w} / ${h}` }}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              quality={90}
              sizes="(min-width: 1440px) 1310px, 92vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </button>
        );
      })}
    </div>
  );

  const desktop = pages.map((page, p) => (
    <div key={p} className="flex h-(--page-h) flex-col justify-center">
    <div className="relative mx-auto h-[calc(var(--u)*1024)] w-[calc(var(--u)*1440)] shrink-0 overflow-hidden">
      {data.title && page.titleY !== undefined ? (
        <h3 className="fg-section absolute" style={{ left: u(60), top: u(page.titleY) }}>
          {data.title}
        </h3>
      ) : null}
      {page.slots.map(([x, y, w, h], s) => {
        const i = order[before[p] + s];
        const item = items[i];
        if (!item) return null;
        const place = {
          left: u(x),
          top: u(y),
          width: u(w),
          height: u(h),
          borderRadius: page.round ? u(12) : undefined,
        };
        const sizes = `(min-width: 1440px) ${w}px, ${Math.ceil((w / 1440) * 100)}vw`;
        if (data.kind === "sites") {
          return (
            <div
              key={item.src}
              className="fg-scroll absolute overflow-y-auto shadow-xl"
              style={place}
              role="group"
              aria-label={`${item.alt} (scrolls)`}
              tabIndex={0}
            >
              <button
                type="button"
                onClick={() => open(i)}
                aria-label={`View ${item.alt}`}
                className="block w-full cursor-pointer"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={item.w}
                  height={item.h}
                  quality={90}
                  sizes={sizes}
                  className="block h-auto w-full"
                />
              </button>
            </div>
          );
        }
        return (
          <button
            key={item.src}
            type="button"
            onClick={() => open(i)}
            aria-label={`${item.video ? "Play" : "View"} ${item.alt}`}
            className="group absolute cursor-pointer overflow-hidden"
            style={place}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              quality={90}
              sizes={sizes}
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            {item.video ? <PlayBadge /> : null}
          </button>
        );
      })}
    </div>
    </div>
  ));

  return (
    <section id={id} className="bg-white px-5 py-12 text-black lg:p-0">
      {data.title ? <h3 className="fg-section lg:hidden">{data.title}</h3> : null}
      <Reveal className={`flex flex-col gap-4 lg:hidden ${data.title ? "mt-6" : ""}`}>{phone}</Reveal>
      <div className="hidden lg:block">{data.kind === "stack" ? column : desktop}</div>

      <dialog
        ref={dialog}
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        aria-label={data.title || "AI videos"}
        className="m-auto max-h-none max-w-none bg-transparent text-white"
      >
        {active ? (
          <figure className="flex w-[92vw] flex-col items-center gap-4">
            <div
              className={`relative w-full ${
                data.kind === "sites" ? "h-[80svh] overflow-y-auto" : "h-[78svh]"
              }`}
            >
              {active.video ? (
                <video
                  key={active.video}
                  src={active.video}
                  poster={active.src}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full object-contain"
                />
              ) : data.kind === "sites" ? (
                <Image
                  src={active.src}
                  alt={active.alt}
                  width={active.w}
                  height={active.h}
                  quality={90}
                  sizes="92vw"
                  className="mx-auto block h-auto w-full max-w-3xl"
                />
              ) : (
                <Image src={active.src} alt={active.alt} fill quality={90} sizes="100vw" className="object-contain" />
              )}
            </div>
            <figcaption className="flex items-center gap-6 text-sm">
              {items.length > 1 && (
                <button type="button" onClick={() => step(-1)} aria-label="Previous">
                  ← Prev
                </button>
              )}
              <span>
                {(index ?? 0) + 1} / {items.length}
              </span>
              {items.length > 1 && (
                <button type="button" onClick={() => step(1)} aria-label="Next">
                  Next →
                </button>
              )}
              <button
                type="button"
                onClick={() => dialog.current?.close()}
                className="underline underline-offset-4"
              >
                Close
              </button>
            </figcaption>
          </figure>
        ) : null}
      </dialog>
    </section>
  );
}

