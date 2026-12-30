import Image from "next/image";
import type { FanItem } from "@/content/site";
import { u } from "@/lib/u";

const arrow = (
  <Image
    src="/ui/arrow.png"
    alt=""
    width={680}
    height={680}
    className="pointer-events-none absolute"
    style={{ left: u(1057), top: u(73), width: u(304), height: u(304) }}
  />
);

/**
 * The desktop fan wrapped two to a row for phones: posters sit side by side,
 * with the same alternating tilt and slightly uneven tops.
 */
function Fan({ fan }: { fan: FanItem[] }) {
  const card = 46; // card width, % of the screen
  const tilt = [5.15, -7.65, 5.13, -6.18];
  const lift = [1, 3, 3, 1]; // uneven tops, as in the design
  const step = Math.max(...fan.map((f) => (card * f.h) / f.w)) + 5;
  const height = Math.ceil(Math.ceil(fan.length / 2) * step) + 6;
  return (
    <div className="relative mt-8 w-full" style={{ aspectRatio: `100 / ${height}` }}>
      {fan.map((item, i) => {
        const alone = i % 2 === 0 && i === fan.length - 1;
        const left = alone ? (100 - card) / 2 : i % 2 ? 50.5 : 3.5;
        const top = Math.floor(i / 2) * step + lift[i % 4] + 2;
        return (
          <div
            key={item.src}
            className="absolute overflow-hidden"
            style={{
              left: `${left}%`,
              top: `${(top / height) * 100}%`,
              width: `${card}%`,
              aspectRatio: `${item.w} / ${item.h}`,
              transform: `rotate(${item.rotate ?? tilt[i % 4]}deg)`,
            }}
          >
            <Image src={item.src} alt={item.alt} fill quality={90} sizes="50vw" className="object-cover" />
          </div>
        );
      })}
    </div>
  );
}

/** Black title page with the section's work fanned out below (Figma "Desktop - 5/11/16"). */
export function Divider({
  id,
  title,
  size = 160,
  fan,
}: {
  id: string;
  title: string[];
  size?: number;
  fan: FanItem[];
}) {
  return (
    <section
      id={id}
      className="relative w-full overflow-hidden bg-black text-white sm:h-[calc(var(--u)*1024)] lg:flex lg:h-(--page-h) lg:flex-col lg:justify-center"
    >
      {/* Phones: the same page recomposed for a tall screen */}
      <div className="mx-auto max-w-lg pt-16 pb-14 sm:hidden">
        <div className="flex items-start justify-between gap-3 px-5">
          <h2 className="text-[14.5vw] leading-none font-medium tracking-[-0.05em]">
            {title.join(" ").replace(/\s+/g, " ").split(/(?<!&) /).map((word) => (
              <span key={word} className="block whitespace-nowrap">
                {word}
              </span>
            ))}
          </h2>
          <Image src="/ui/arrow.png" alt="" width={680} height={680} className="-mt-3 -mr-1 size-[20vw] max-h-24 max-w-24 shrink-0" />
        </div>
        <Fan fan={fan} />
      </div>

      <div className="relative mx-auto hidden h-full w-[calc(var(--u)*1440)] sm:block lg:h-[calc(var(--u)*1024)] lg:shrink-0">
      <h2
        className="fg-divider absolute"
        style={{ left: u(60), top: u(145), fontSize: u(size) }}
      >
        {title.join("\n")}
      </h2>
      {arrow}
      {fan.map((item) => (
        <div
          key={item.src}
          className="absolute overflow-hidden"
          style={{
            left: u(item.x),
            top: u(item.y),
            width: u(item.w),
            height: u(item.h),
            transform: item.rotate ? `rotate(${item.rotate}deg)` : undefined,
            zIndex: item.z,
          }}
        >
          <Image
            src={item.src}
            alt={item.alt}
            fill
            quality={90}
            sizes="(min-width: 1024px) 25vw, 40vw"
            className="object-cover"
          />
        </div>
      ))}
      </div>
    </section>
  );
}
