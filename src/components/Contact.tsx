import Image from "next/image";
import { profile, socials } from "@/content/portfolio";
import { Placeholder } from "./Placeholder";
import { Reveal } from "./Reveal";
import { Slide } from "./Slide";

export function Contact() {
  const link = "underline decoration-2 underline-offset-8 hover:text-white/70";
  return (
    <Slide id="contact" dark>
      <div className="grid flex-1 items-center gap-12 lg:grid-cols-[3fr_2fr]">
        <Reveal>
          <h2 className="display title-xl">
            let’s Start
            <br />
            Something
          </h2>
          <ul className="mt-12 space-y-4 text-[clamp(1.25rem,3vw,2.75rem)] break-all">
            <li>
              <a className={link} href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </li>
            <li>
              <a className={link} href={`tel:${profile.phone.replace(/\s/g, "")}`}>
                {profile.phone}
              </a>
            </li>
          </ul>
          <h3 className="mt-14 text-xl font-bold">Social Links</h3>
          <ul className="mt-4 flex flex-wrap gap-x-16 gap-y-3 text-lg">
            {socials.map(({ label, href }) => (
              <li key={label}>
                {href ? (
                  <a className={link} href={href} target="_blank" rel="noopener noreferrer">
                    {label}
                  </a>
                ) : (
                  label
                )}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal className="relative aspect-square w-full max-w-xl justify-self-end">
          {profile.contactImage ? (
            <Image
              src={profile.contactImage}
              alt=""
              fill
              sizes="(min-width: 1024px) 35vw, 100vw"
              className="rounded-lg object-cover"
            />
          ) : (
            <Placeholder label="Your best work / photo" dark />
          )}
        </Reveal>
      </div>
      <p className="mt-12 text-center text-xl">Thanks for watching!</p>
    </Slide>
  );
}
