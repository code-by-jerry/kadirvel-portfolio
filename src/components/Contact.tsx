"use client";

import Image from "next/image";
import { profile, socials } from "@/content/portfolio";
import { driveImageLoader, isDriveCdnUrl } from "@/lib/drive-loader";
import { Placeholder } from "./Placeholder";
import { Reveal } from "./Reveal";
import { Slide } from "./Slide";

export function Contact({
  featuredVisual,
}: {
  featuredVisual?: {
    src: string;
    title: string;
    subtitle: string;
    driveUrl: string;
  };
}) {
  const link =
    "underline decoration-2 underline-offset-8 transition-opacity hover:opacity-70";
  const imageSrc = profile.contactImage || featuredVisual?.src || profile.photo;
  const useDriveLoader = isDriveCdnUrl(imageSrc);

  return (
    <Slide id="contact" page={13} tone="alt">
      <div className="my-auto grid items-center gap-10 lg:grid-cols-[3fr_2fr] lg:gap-16">
        <Reveal>
          <h2 className="display title-xl">
            let’s Start
            <br />
            Something
          </h2>

          <ul className="mt-9 space-y-3 text-[clamp(1.15rem,2.6vw,2.5rem)] font-medium break-words sm:mt-12 sm:space-y-4">
            <li>
              <a className={link} href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </li>
            <li>
              <a
                className={link}
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
              >
                {profile.phone}
              </a>
            </li>
          </ul>

          <h3 className="mt-11 text-base font-bold uppercase tracking-wider text-muted sm:mt-14 sm:text-lg">
            Social & Portfolio Links
          </h3>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3 text-base sm:gap-x-12 sm:text-lg">
            {socials.map(({ label, href }) => (
              <li key={label}>
                {href ? (
                  <a
                    className={`${link} inline-flex items-center gap-1 font-medium`}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{label}</span>
                    <span aria-hidden="true" className="text-sm">
                      ↗
                    </span>
                  </a>
                ) : (
                  <span className="text-muted">{label}</span>
                )}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="mx-auto w-full max-w-md lg:mx-0 lg:max-w-lg lg:justify-self-end">
          {imageSrc ? (
            <a
              href={featuredVisual?.driveUrl ?? "#work"}
              target={featuredVisual?.driveUrl ? "_blank" : undefined}
              rel={featuredVisual?.driveUrl ? "noopener noreferrer" : undefined}
              className="group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl bg-surface ring-1 ring-line shadow-sm"
            >
              <Image
                src={imageSrc}
                alt={featuredVisual?.title ?? `${profile.name} featured creative`}
                fill
                loader={useDriveLoader ? driveImageLoader : undefined}
                referrerPolicy={useDriveLoader ? "no-referrer" : undefined}
                sizes="(min-width: 1024px) 34vw, (min-width: 640px) 70vw, 92vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              {featuredVisual ? (
                <span className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 text-xs text-white sm:text-sm">
                  <span>
                    <strong className="block font-semibold">
                      {featuredVisual.title}
                    </strong>
                    <span className="text-white/75">
                      {featuredVisual.subtitle}
                    </span>
                  </span>
                  <span className="rounded-full bg-white/20 px-3 py-1 font-semibold backdrop-blur-md">
                    View ↗
                  </span>
                </span>
              ) : null}
            </a>
          ) : (
            <div className="aspect-square w-full">
              <Placeholder label="Your best work / photo" />
            </div>
          )}
        </Reveal>
      </div>

      <p className="mt-10 text-center text-base font-medium text-muted sm:mt-12 sm:text-xl">
        Thanks for watching!
      </p>
    </Slide>
  );
}
