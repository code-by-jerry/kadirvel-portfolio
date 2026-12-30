import Image from "next/image";
import { contact, profile, socials } from "@/content/site";
import { ABS, at } from "@/lib/u";

const link = "underline decoration-1 underline-offset-[0.35em] hover:opacity-70";

export function Contact() {
  return (
    <section
      id="contact"
      className="relative bg-black px-5 pt-12 pb-24 text-white lg:h-[calc(var(--u)*1024)] lg:p-0"
    >
      <h2 className={`fg-name ${ABS} lg:whitespace-nowrap`} style={at(86, 105)}>
        {contact.heading[0]}
        <br className="lg:hidden" />
        <span className="lg:hidden"> </span>
      </h2>
      <p className={`fg-name hidden ${ABS} lg:block lg:whitespace-nowrap`} style={at(86, 242)}>
        {contact.heading[1]}
      </p>
      <p className={`fg-name -mt-1 lg:hidden`}>{contact.heading[1]}</p>

      <ul className="mt-8 space-y-3 lg:mt-0 lg:contents">
        <li
          className={`fg-s40 tracking-[0.03em] break-all ${ABS}`}
          style={at(86, 493)}
        >
          <a className={link} href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </li>
        <li
          className={`fg-s40 tracking-[0.03em] ${ABS}`}
          style={at(86, 580)}
        >
          <a className={link} href={`tel:${profile.phone.replace(/\s/g, "")}`}>
            {profile.phone}
          </a>
        </li>
      </ul>

      <h3
        className={`fg-head mt-8 font-bold tracking-[0.03em] lg:mt-0 ${ABS}`}
        style={at(86, 737)}
      >
        Social Links
      </h3>
      <ul className="mt-4 flex flex-wrap gap-x-10 gap-y-2 lg:mt-0 lg:contents">
        {socials.map(({ label, href }, i) => (
          <li
            key={label}
            className={`fg-s25 tracking-[-0.04em] ${ABS}`}
            style={at([125, 252, 388][i], 812)}
          >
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

      <div
        className={`relative mt-8 aspect-square w-full max-w-md sm:aspect-3/4 lg:mt-0 lg:max-w-none ${ABS}`}
        style={at(811, 143, 553, 737)}
      >
        <Image
          src={contact.image}
          alt="Kadirvel at his desk"
          fill
          sizes="(min-width: 1024px) 40vw, 90vw"
          className="object-cover"
        />
      </div>

      <p
        className={`fg-s25 mt-8 text-center tracking-[-0.04em] text-[#858585] lg:mt-0 ${ABS}`}
        style={at(620, 962, 201)}
      >
        {contact.thanks}
      </p>
    </section>
  );
}
