"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import type { WorkCategory, WorkItem } from "@/content/portfolio";
import { driveImageLoader, isDriveCdnUrl } from "@/lib/drive-loader";
import { Placeholder } from "./Placeholder";

function getGridClass(category: WorkCategory): string {
  if (category.ratio === "16 / 10") {
    return "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";
  }
  if (category.columns === 4) {
    return "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4";
  }
  return "grid-cols-2 lg:grid-cols-3";
}

export function Gallery({ category }: { category: WorkCategory }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [activeGroup, setActiveGroup] = useState<string>("All");
  const [expanded, setExpanded] = useState(false);
  const [index, setIndex] = useState<number | null>(null);
  const [slideIndex, setSlideIndex] = useState(0);

  const groups = useMemo(() => {
    const distinct = Array.from(
      new Set(
        category.items
          .map((item) => item.group)
          .filter((g): g is string => Boolean(g)),
      ),
    );
    return distinct.length > 1 ? ["All", ...distinct] : [];
  }, [category.items]);

  const filteredItems = useMemo(() => {
    if (activeGroup === "All") return category.items;
    return category.items.filter((item) => item.group === activeGroup);
  }, [activeGroup, category.items]);

  const limit = category.initialLimit || 6;
  const visibleItems = expanded ? filteredItems : filteredItems.slice(0, limit);
  const hiddenCount = Math.max(0, filteredItems.length - visibleItems.length);

  // Viewable items in the current filter for smooth modal stepping
  const viewable = useMemo(
    () =>
      filteredItems.filter(
        (item) => item.src || item.video || item.videoPreviewUrl,
      ),
    [filteredItems],
  );

  const active = index === null ? null : viewable[index] ?? null;
  const activeSlides = active?.kind === "carousel" ? active.slides ?? [] : [];
  const currentSlide =
    activeSlides.length > 0
      ? activeSlides[Math.min(slideIndex, activeSlides.length - 1)]
      : null;

  function open(item: WorkItem) {
    const idx = viewable.indexOf(item);
    if (idx === -1) return;
    setIndex(idx);
    setSlideIndex(0);
    dialog.current?.showModal();
  }

  function stepItem(by: number) {
    if (viewable.length === 0) return;
    setSlideIndex(0);
    setIndex((i) =>
      i === null ? null : (i + by + viewable.length) % viewable.length,
    );
  }

  function stepSlide(by: number) {
    if (activeSlides.length <= 1) return;
    setSlideIndex(
      (s) => (s + by + activeSlides.length) % activeSlides.length,
    );
  }

  function selectGroup(group: string) {
    setActiveGroup(group);
    setExpanded(false);
  }

  function renderTile(item: WorkItem) {
    const isVideo = Boolean(item.kind === "video" || item.video || item.videoPreviewUrl);
    const isCarousel = Boolean(item.kind === "carousel" && item.slides?.length);
    const useDriveLoader = isDriveCdnUrl(item.src);

    return (
      <span
        className="relative block w-full overflow-hidden rounded-xl bg-surface ring-1 ring-line transition-shadow duration-300 group-hover:shadow-lg"
        style={{ aspectRatio: category.ratio }}
      >
        {item.src ? (
          <Image
            src={item.src}
            alt={item.title}
            fill
            loader={useDriveLoader ? driveImageLoader : undefined}
            referrerPolicy={useDriveLoader ? "no-referrer" : undefined}
            sizes={
              category.ratio === "16 / 10"
                ? "(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 94vw"
                : "(min-width: 1024px) 24vw, 48vw"
            }
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <Placeholder label={item.title} />
        )}

        {/* Top-left media type badge */}
        {isVideo ? (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
            <span aria-hidden="true">▶</span>
            <span>Play</span>
          </span>
        ) : isCarousel ? (
          <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-black/80 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
            <span>{item.slides!.length} Slides</span>
          </span>
        ) : null}

        {/* Bottom caption overlay (always subtle on videos, reveals on hover for images) */}
        <span
          className={`pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-3 text-left text-white transition-opacity duration-300 sm:p-3.5 ${
            isVideo
              ? "opacity-100"
              : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
          }`}
        >
          <span className="line-clamp-1 text-xs font-semibold sm:text-sm">
            {item.title}
          </span>
        </span>
      </span>
    );
  }

  return (
    <>
      {groups.length > 0 ? (
        <div
          role="tablist"
          aria-label={`${category.label} filters`}
          className="mb-5 flex flex-wrap gap-2"
        >
          {groups.map((group) => {
            const count =
              group === "All"
                ? category.items.length
                : category.items.filter((i) => i.group === group).length;
            const selected = activeGroup === group;
            return (
              <button
                key={group}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => selectGroup(group)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                  selected
                    ? "bg-accent-bg text-accent-ink"
                    : "border border-line-strong bg-bg text-muted hover:text-ink"
                }`}
              >
                {group}{" "}
                <span className="opacity-70 tabular-nums">({count})</span>
              </button>
            );
          })}
        </div>
      ) : null}

      <ul className={`grid gap-3.5 sm:gap-5 md:gap-6 ${getGridClass(category)}`}>
        {visibleItems.map((item) => (
          <li key={item.id}>
            {item.href ? (
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${item.title} (opens in a new tab)`}
                className="group block"
              >
                {renderTile(item)}
              </a>
            ) : item.src || item.video || item.videoPreviewUrl ? (
              <button
                type="button"
                onClick={() => open(item)}
                aria-label={`View ${item.title}`}
                className="group block w-full cursor-pointer text-left"
              >
                {renderTile(item)}
              </button>
            ) : (
              renderTile(item)
            )}
          </li>
        ))}
      </ul>

      {filteredItems.length > limit ? (
        <div className="mt-7 flex justify-center sm:justify-start">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-line-strong bg-bg px-5 py-2.5 text-xs font-semibold text-ink transition-colors hover:bg-accent-bg hover:text-accent-ink sm:text-sm"
          >
            {expanded ? (
              <span>Show featured ({limit})</span>
            ) : (
              <span>
                View all {filteredItems.length} creatives (+{hiddenCount} more)
              </span>
            )}
          </button>
        </div>
      ) : null}

      <dialog
        ref={dialog}
        onClose={() => {
          setIndex(null);
          setSlideIndex(0);
        }}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            if (activeSlides.length > 1) stepSlide(1);
            else stepItem(1);
          }
          if (e.key === "ArrowLeft") {
            if (activeSlides.length > 1) stepSlide(-1);
            else stepItem(-1);
          }
        }}
        aria-label={category.label}
        className="m-auto max-h-none max-w-none bg-transparent p-3 text-white sm:p-6"
      >
        {active ? (
          <figure className="flex w-[94vw] max-w-6xl flex-col items-center gap-3 sm:gap-4">
            {/* Modal Header */}
            <div className="flex w-full flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
              <div className="flex items-center gap-2.5">
                <span className="rounded-full bg-white/15 px-2.5 py-1 font-medium tabular-nums">
                  {(index ?? 0) + 1} / {viewable.length}
                </span>
                <span className="font-semibold text-white">
                  {currentSlide ? currentSlide.title : active.title}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                {(currentSlide?.driveUrl ?? active.driveUrl) ? (
                  <a
                    href={currentSlide?.driveUrl ?? active.driveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 font-medium text-white transition-colors hover:bg-white hover:text-black"
                  >
                    <span>Open in Drive</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                ) : null}

                <button
                  type="button"
                  onClick={() => dialog.current?.close()}
                  aria-label="Close preview"
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white px-3.5 py-1.5 font-semibold text-black transition-opacity hover:opacity-90"
                >
                  Close ✕
                </button>
              </div>
            </div>

            {/* Media Stage */}
            <div className="relative h-[70svh] w-full sm:h-[75svh]">
              {active.videoPreviewUrl ? (
                <iframe
                  key={active.videoPreviewUrl}
                  src={active.videoPreviewUrl}
                  title={active.title}
                  allow="autoplay; fullscreen"
                  allowFullScreen
                  className="h-full w-full rounded-xl border border-white/15 bg-black"
                />
              ) : active.video ? (
                <video
                  key={active.video}
                  src={active.video}
                  poster={active.src}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full rounded-xl bg-black object-contain"
                />
              ) : (
                <Image
                  key={currentSlide ? currentSlide.id : active.id}
                  src={
                    currentSlide
                      ? currentSlide.fullSrc
                      : (active.fullSrc ?? active.src!)
                  }
                  alt={currentSlide ? currentSlide.title : active.title}
                  fill
                  loader={
                    isDriveCdnUrl(
                      currentSlide
                        ? currentSlide.fullSrc
                        : (active.fullSrc ?? active.src),
                    )
                      ? driveImageLoader
                      : undefined
                  }
                  referrerPolicy="no-referrer"
                  sizes="94vw"
                  className="object-contain"
                />
              )}
            </div>

            {/* Modal Footer Navigation */}
            <figcaption className="flex w-full flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
              {activeSlides.length > 1 ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepSlide(-1)}
                    className="cursor-pointer rounded-full border border-white/25 bg-white/10 px-3 py-1.5 hover:bg-white hover:text-black"
                  >
                    ‹ Prev Slide
                  </button>
                  <span className="px-1 tabular-nums text-white/80">
                    Slide {slideIndex + 1} of {activeSlides.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => stepSlide(1)}
                    className="cursor-pointer rounded-full border border-white/25 bg-white/10 px-3 py-1.5 hover:bg-white hover:text-black"
                  >
                    Next Slide ›
                  </button>
                </div>
              ) : (
                <span className="text-white/65">{category.label}</span>
              )}

              {viewable.length > 1 ? (
                <div className="ml-auto flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => stepItem(-1)}
                    aria-label="Previous creative"
                    className="cursor-pointer rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 font-medium hover:bg-white hover:text-black"
                  >
                    ← Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => stepItem(1)}
                    aria-label="Next creative"
                    className="cursor-pointer rounded-full border border-white/25 bg-white/10 px-3.5 py-1.5 font-medium hover:bg-white hover:text-black"
                  >
                    Next →
                  </button>
                </div>
              ) : null}
            </figcaption>
          </figure>
        ) : null}
      </dialog>
    </>
  );
}
