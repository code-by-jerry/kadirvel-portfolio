import Image from "next/image";
import { aiSection } from "@/content/site";
import { u } from "@/lib/u";

/** "AI - Video Creatives" title page with the tool logos floating around it. */
export function AiDivider() {
  return (
    <section
      id={aiSection.id}
      className="relative w-full overflow-hidden bg-black text-white sm:h-[calc(var(--u)*1024)] lg:flex lg:h-(--page-h) lg:flex-col lg:justify-center"
    >
      {/* Phones: logos float around the title, as on desktop */}
      <div className="relative mx-auto aspect-390/600 w-full max-w-lg sm:hidden">
        <h2 className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center text-[18vw] leading-[0.95] font-bold tracking-[-0.05em]">
          {aiSection.title.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>
        {aiSection.logos.map((logo, i) => {
          const [x, y] = [[58, 15], [18, 27], [82, 73], [44, 85]][i];
          return (
            <div
              key={logo.alt}
              className="absolute aspect-square w-[21%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[22%]"
              style={{ left: `${x}%`, top: `${y}%`, rotate: `${logo.rotate}deg` }}
            >
              <Image src={logo.src} alt={logo.alt} fill sizes="96px" className="object-cover" />
            </div>
          );
        })}
      </div>

      <div className="relative mx-auto hidden h-full w-[calc(var(--u)*1440)] sm:block lg:h-[calc(var(--u)*1024)] lg:shrink-0">
      <h2
        className="absolute text-center font-bold"
        style={{
          left: 0,
          right: 0,
          top: u(350),
          fontSize: u(175),
          lineHeight: u(150),
          letterSpacing: "-0.045em",
        }}
      >
        {aiSection.title.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </h2>
      {aiSection.logos.map((logo) => (
        <div
          key={logo.alt}
          className="absolute overflow-hidden"
          style={{
            left: u(logo.x),
            top: u(logo.y),
            width: u(logo.size),
            height: u(logo.size),
            borderRadius: "22%",
            transform: `rotate(${logo.rotate}deg)`,
          }}
        >
          <Image
            src={logo.src}
            alt={logo.alt}
            fill
            sizes="160px"
            className="object-cover"
          />
        </div>
      ))}
      </div>
    </section>
  );
}
