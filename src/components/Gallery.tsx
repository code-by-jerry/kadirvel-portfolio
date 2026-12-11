"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { WorkCategory, WorkItem } from "@/content/portfolio";
import { Placeholder } from "./Placeholder";

const grid = {
  3: "grid-cols-1 sm:grid-cols-3",
  4: "grid-cols-2 lg:grid-cols-4",
};

export function Gallery({ category }: { category: WorkCategory }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);

  // Only items with a file can open in the viewer
  const viewable = category.items.filter((item) => item.src || item.video);
  const active = index === null ? null : viewable[index];

  function open(item: WorkItem) {
    setIndex(viewable.indexOf(item));
    dialog.current?.showModal();
  }

  function step(by: number) {
    setIndex((i) => (i === null ? i : (i + by + viewable.length) % viewable.length));
  }

  function tile(item: WorkItem) {
    return (
      <span
        className="relative block w-full overflow-hidden rounded-lg"
        style={{ aspectRatio: category.ratio }}
      >
        {item.src ? (
          <Image
            src={item.src}
            alt={item.title}
            fill
            sizes="(min-width: 1024px) 25vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <Placeholder label={item.title} dark />
        )}
        {item.video || item.href ? (
          <span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 text-xs font-bold text-black">
            ▶ Play
          </span>
        ) : null}
      </span>
    );
  }

  return (
    <>
      <ul className={`grid gap-4 md:gap-7 ${grid[category.columns]}`}>
        {category.items.map((item) => (
          <li key={item.title}>
            {item.href ? (
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${item.title} (opens in a new tab)`}
                className="group block"
              >
                {tile(item)}
              </a>
            ) : item.src || item.video ? (
              <button
                type="button"
                onClick={() => open(item)}
                aria-label={`View ${item.title}`}
                className="group block w-full cursor-pointer"
              >
                {tile(item)}
              </button>
            ) : (
              tile(item)
            )}
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        aria-label={category.label}
        className="m-auto max-h-none max-w-none bg-transparent text-white"
      >
        {active ? (
          <figure className="flex w-[92vw] flex-col items-center gap-4">
            <div className="relative h-[78svh] w-full">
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
              ) : (
                <Image
                  src={active.src!}
                  alt={active.title}
                  fill
                  sizes="92vw"
                  className="object-contain"
                />
              )}
            </div>
            <figcaption className="flex items-center gap-6">
              {viewable.length > 1 && (
                <button type="button" onClick={() => step(-1)} aria-label="Previous">
                  ←
                </button>
              )}
              <span>{active.title}</span>
              {viewable.length > 1 && (
                <button type="button" onClick={() => step(1)} aria-label="Next">
                  →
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
    </>
  );
}
