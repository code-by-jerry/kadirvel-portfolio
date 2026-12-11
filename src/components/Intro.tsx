import Image from "next/image";
import { about, driveConfig, profile } from "@/content/portfolio";
import { Placeholder } from "./Placeholder";
import { Reveal } from "./Reveal";
import { Slide } from "./Slide";

export function Hero() {
  return (
    <Slide id="top" showHeaderToggle>
      <div className="mt-4 sm:mt-8 md:mt-14">
        <p className="text-base font-medium text-ink sm:text-lg md:text-xl">
          Presented By: <span className="font-bold">{profile.name}</span>
        </p>
      </div>

      <div className="mt-auto pt-12">
        <div className="flex flex-col gap-6 border-b border-line pb-6 md:flex-row md:items-end md:justify-between md:pb-8">
          <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-base font-medium sm:text-lg md:text-xl">
            {profile.roles.map((role, index) => (
              <span key={role} className="inline-flex items-center gap-2.5">
                {index > 0 ? (
                  <span aria-hidden="true" className="text-subtle">
                    /
                  </span>
                ) : null}
                <span>{role}</span>
              </span>
            ))}
          </p>

          <ul className="space-y-0.5 text-sm sm:text-base md:text-right md:text-lg">
            <li>
              <a
                href={`mailto:${profile.email}`}
                className="transition-colors hover:text-muted hover:underline hover:underline-offset-4"
              >
                {profile.email}
              </a>
            </li>
            <li>
              <a
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
                className="transition-colors hover:text-muted hover:underline hover:underline-offset-4"
              >
                {profile.phone}
              </a>
            </li>
            <li className="text-muted">{profile.location}</li>
          </ul>
        </div>

        <h1 className="mt-5 sm:mt-7">
          <span className="sr-only">{profile.name} — Portfolio</span>
          {/* Proportionally scaled SVG wordmark spanning full container width without glyph distortion */}
          <svg
            viewBox="0 0 1130 238"
            className="block h-auto w-full select-none"
            aria-hidden="true"
          >
            <text
              x="-8"
              y="224"
              fill="currentColor"
              fontFamily="var(--font-sans)"
              fontSize="296"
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
      <div className="my-auto grid items-center gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16 xl:gap-24">
        <Reveal className="order-2 mx-auto w-full max-w-md lg:order-1 lg:mx-0 lg:max-w-[31rem]">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#f3f3f1] ring-1 ring-line shadow-sm">
            {profile.photo ? (
              <Image
                src={profile.photo}
                alt={`${profile.name} — ${profile.roles[0]}`}
                fill
                loading="eager"
                sizes="(min-width: 1024px) 38vw, (min-width: 640px) 70vw, 92vw"
                className="object-cover object-[50%_14%]"
              />
            ) : (
              <Placeholder label="Your photo / illustration" />
            )}
          </div>
        </Reveal>

        <Reveal className="order-1 lg:order-2">
          <h2 className="display text-[clamp(2.6rem,6.8vw,7.5rem)]">
            Hello!
            <br />
            I’m {profile.name}
          </h2>
          <p className="mt-7 max-w-2xl text-lg font-medium leading-snug sm:mt-9 sm:text-xl md:text-2xl">
            {about.lead}
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg md:text-xl">
            {about.body}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex items-center gap-2 rounded-full bg-accent-bg px-5 py-2.5 text-sm font-semibold text-accent-ink transition-opacity hover:opacity-90"
            >
              Explore Work
              <span aria-hidden="true">↓</span>
            </a>
            <a
              href={driveConfig.rootUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-line-strong bg-surface/60 px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-surface-hover"
            >
              Drive Assets
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </Reveal>
      </div>

      <ul className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-sm sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:text-base md:text-lg">
        <li>
          <a
            href={`mailto:${profile.email}`}
            className="font-medium transition-colors hover:text-muted hover:underline hover:underline-offset-4"
          >
            {profile.email}
          </a>
        </li>
        <li>
          <a
            href={`tel:${profile.phone.replace(/\s/g, "")}`}
            className="font-medium transition-colors hover:text-muted hover:underline hover:underline-offset-4"
          >
            {profile.phone}
          </a>
        </li>
        <li className="text-muted">{profile.location}</li>
      </ul>
    </Slide>
  );
}
