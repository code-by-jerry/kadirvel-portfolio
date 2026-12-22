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
      className="relative w-full overflow-hidden bg-black text-white"
      style={{ height: u(1024) }}
    >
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
    </section>
  );
}
