import Image from "next/image";
import { aiSection } from "@/content/site";
import { u } from "@/lib/u";

/** "AI - Video Creatives" title page with the tool logos floating around it. */
export function AiDivider() {
  return (
    <section
      id={aiSection.id}
      className="relative w-full overflow-hidden bg-black text-white"
      style={{ height: u(1024) }}
    >
      <h2
        className="absolute text-center font-medium"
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
    </section>
  );
}
