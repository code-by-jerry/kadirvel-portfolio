import Image from "next/image";
import { about, profile } from "@/content/portfolio";
import { Placeholder } from "./Placeholder";
import { Reveal } from "./Reveal";
import { Slide } from "./Slide";

export function Hero() {
  const contact = [profile.email, profile.phone, profile.location];
  return (
    <Slide id="top">
      <p className="text-lg md:mt-16 md:text-xl">Presented By: {profile.name}</p>
      <div className="mt-auto">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <p className="text-base md:text-xl">{profile.roles.join("  /  ")}</p>
          <ul className="text-base md:text-right md:text-xl">
            {contact.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
        <h1 className="mt-6">
          <span className="sr-only">{profile.name} — Portfolio</span>
          {/* SVG text so the word always spans the full width */}
          <svg viewBox="0 0 1000 290" className="block w-full" aria-hidden="true">
            <text
              x="0"
              y="225"
              textLength="1000"
              lengthAdjust="spacingAndGlyphs"
              fill="currentColor"
              fontSize="300"
              fontWeight="700"
              letterSpacing="-14"
            >
              Portfolio
            </text>
          </svg>
        </h1>
      </div>
    </Slide>
  );
}

export function About() {
  return (
    <Slide id="about" page={2}>
      <div className="grid flex-1 items-center gap-10 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <Reveal className="relative order-2 aspect-square w-full max-w-xl lg:order-1">
          {profile.photo ? (
            <Image
              src={profile.photo}
              alt={profile.name}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="rounded-lg object-cover"
            />
          ) : (
            <Placeholder label="Your photo / illustration" />
          )}
        </Reveal>
        <Reveal className="order-1 lg:order-2">
          <h2 className="display text-[clamp(2.75rem,7vw,8rem)]">
            Hello!
            <br />
            I’m {profile.name}
          </h2>
          <p className="mt-10 max-w-2xl text-xl md:text-2xl">{about.lead}</p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted md:text-xl">
            {about.body}
          </p>
        </Reveal>
      </div>
      <ul className="mt-10 flex flex-col gap-2 text-base md:flex-row md:justify-between md:text-xl">
        <li>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </li>
        <li>
          <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
        </li>
        <li>{profile.location}</li>
      </ul>
    </Slide>
  );
}
