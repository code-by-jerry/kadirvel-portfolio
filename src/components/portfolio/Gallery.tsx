"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Gallery as GalleryData, Tile } from "@/content/site";
import { Reveal } from "./Reveal";

const cols = {
  3: "grid-cols-1 sm:grid-cols-3",
  4: "grid-cols-2 lg:grid-cols-4",
};

function PlayBadge() {
  return (
    <span className="absolute right-3 bottom-3 flex size-11 items-center justify-center rounded-full bg-white/90 text-black shadow">
      <svg viewBox="0 0 24 24" className="ml-0.5 size-5" fill="currentColor" aria-hidden="true">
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

  // Every tile uses the shape of the first item; others are letterboxed.
  const base = items[0];
  const ratio = `${base.w} / ${base.h}`;

  function button(item: Tile, i: number, shape?: string, fit: "cover" | "top" = "cover") {
    const same = !shape && item.w / item.h === base.w / base.h;
    return (
      <button
        type="button"
        onClick={() => open(i)}
        aria-label={`${item.video ? "Play" : "View"} ${item.alt}`}
        className="group relative block w-full cursor-pointer overflow-hidden bg-neutral-100"
        style={{ aspectRatio: shape ?? ratio }}
      >
        <Image
          src={item.src}
          alt={item.alt}
          fill
          sizes="(min-width: 1024px) 30vw, 90vw"
          className={`transition-transform duration-500 group-hover:scale-[1.03] ${
            fit === "top" ? "object-cover object-top" : same || shape ? "object-cover" : "object-contain bg-black"
          }`}
        />
        {item.video ? <PlayBadge /> : null}
      </button>
    );
  }

  let body: React.ReactNode;
  if (data.kind === "stack") {
    body = (
      <ul className="flex flex-col gap-6 lg:gap-[calc(var(--u)*40)]">
        {items.map((item, i) => (
          <li key={item.src}>{button(item, i, `${item.w} / ${item.h}`)}</li>
        ))}
      </ul>
    );
  } else if (data.kind === "sizes") {
    body = (
      <ul className="grid gap-4 sm:grid-cols-3 lg:gap-[calc(var(--u)*45)]">
        <li className="flex flex-col gap-4 lg:gap-[calc(var(--u)*45)]">
          {[0, 2].map((i) => (
            <div key={items[i].src}>{button(items[i], i, "1 / 1")}</div>
          ))}
        </li>
        {[1, 3].map((i) => (
          <li key={items[i].src}>{button(items[i], i, "9 / 16")}</li>
        ))}
      </ul>
    );
  } else if (data.kind === "sites") {
    body = (
      <ul className="grid gap-6 sm:grid-cols-3 lg:gap-[calc(var(--u)*45)]">
        {items.map((item, i) => (
          <li key={item.src}>
            <div
              className="fg-scroll relative w-full overflow-y-auto bg-neutral-100"
              style={{ aspectRatio: "420 / 747" }}
              role="group"
              aria-label={`${item.alt} (scrolls)`}
              tabIndex={0}
            >
              <Image
                src={item.src}
                alt={item.alt}
                width={item.w}
                height={item.h}
                sizes="(min-width: 1024px) 30vw, 90vw"
                className="block h-auto w-full"
              />
            </div>
            <button
              type="button"
              onClick={() => open(i)}
              className="fg-small mt-2 text-black/60 underline underline-offset-4"
            >
              View full page
            </button>
          </li>
        ))}
      </ul>
    );
  } else {
    body = (
      <ul className={`grid gap-4 lg:gap-[calc(var(--u)*45)] ${cols[data.columns]}`}>
        {items.map((item, i) => (
          <li key={item.src}>{button(item, i)}</li>
        ))}
      </ul>
    );
  }

  return (
    <section
      id={id}
      className="bg-white px-5 py-14 text-black lg:px-[calc(var(--u)*60)] lg:py-[calc(var(--u)*100)]"
    >
      {data.title ? <h3 className="fg-section">{data.title}</h3> : null}
      <Reveal className={data.title ? "mt-8 lg:mt-[calc(var(--u)*70)]" : ""}>{body}</Reveal>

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
                  sizes="92vw"
                  className="mx-auto block h-auto w-full max-w-3xl"
                />
              ) : (
                <Image src={active.src} alt={active.alt} fill sizes="92vw" className="object-contain" />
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

