import Image from "next/image";
import {
  about,
  aboutImage,
  contents,
  experience,
  profile,
  services,
  tools,
} from "@/content/site";
import { ABS, at, u } from "@/lib/u";
import { Reveal } from "./Reveal";

const page =
  "relative bg-white px-5 py-16 text-black lg:h-(--page-h) lg:p-0";

export function About() {
  return (
    <section id="about" className={`${page} max-sm:pt-0`}>
      <Reveal className="lg:contents">
        <div
          className={`relative mb-6 aspect-4/5 w-full sm:aspect-video lg:order-none lg:mb-0 ${ABS}`}
          style={at(222, 207, 1162, 654)}
        >
          <Image
            src={aboutImage.f}
            alt={`Portrait of ${profile.name}`}
            fill
            quality={90}
            sizes="(min-width: 1024px) 80vw, (min-width: 640px) 100vw, 220vw"
            className="object-cover object-[80%_center] max-sm:object-[95%_bottom] lg:object-contain lg:object-center"
          />
        </div>
        <h2
          className={`fg-hello lg:whitespace-nowrap ${ABS}`}
          style={at(104, 269)}
        >
          Hello!
        </h2>
        <p
          className={`fg-name font-normal lg:whitespace-nowrap ${ABS}`}
          style={at(104, 374)}
        >
          I’m {profile.name}
        </p>
        <p className={`fg-body mt-5 max-w-xl lg:mt-0 ${ABS}`} style={at(104, 558, 480)}>
          {about.lead}
        </p>
        <p className={`fg-body mt-4 max-w-xl lg:mt-0 ${ABS}`} style={at(104, 669, 590)}>
          {about.body}
        </p>
      </Reveal>
    </section>
  );
}

const rowOne = [198, 497, 791, 1091];
const rowTwo = [267, 566, 860, 1160];

export function Services() {
  return (
    <section id="services" className={page}>
      <h2 className={`fg-title ${ABS}`} style={at(71, 178)}>
        What I do?
        <br />
        (and love doing)
      </h2>
      <p className={`fg-body mt-5 max-w-2xl lg:mt-0 ${ABS}`} style={at(75, 522, 630)}>
        {services.intro}
      </p>
      <ul className="fg-label mt-8 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4 lg:mt-0 lg:contents">
        {services.list.map((name, i) => {
          const row = i < 4 ? 0 : 1;
          const x = (row ? rowTwo : rowOne)[i % 4];
          return (
            <li
              key={name}
              className={`lg:whitespace-nowrap ${ABS}`}
              style={at(x, row ? 791 : 706)}
            >
              {name}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function Tools() {
  return (
    <section id="tools" className={page}>
      <h2 className={`fg-title ${ABS}`} style={at(71, 178)}>
        Tools
        <br />
        I’m fluent in.
      </h2>
      <p className={`fg-body mt-5 max-w-3xl lg:mt-0 ${ABS}`} style={at(75, 510, 780)}>
        {tools
          .split("**")
          .map((part, i) => (i % 2 ? <strong key={part}>{part}</strong> : part))}
      </p>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className={page}>
      <h2 className={`fg-title ${ABS}`} style={at(71, 178)}>
        Where
        <br />
        I’ve worked.
      </h2>
      <div className="mt-6 lg:mt-0 lg:contents">
        <p
          className={`fg-s25 fg-muted font-medium tracking-[0.03em] ${ABS}`}
          style={at(71, 534)}
        >
          {experience.period}
        </p>
        <h3
          className={`fg-s40 mt-2 font-medium tracking-[-0.03em] text-black lg:mt-0 ${ABS}`}
          style={at(71, 575)}
        >
          {experience.role}
        </h3>
        <p
          className={`fg-s25 fg-muted font-medium tracking-[-0.03em] ${ABS}`}
          style={at(71, 631)}
        >
          {experience.company}
        </p>
        <p className={`fg-body mt-4 max-w-sm lg:mt-0 ${ABS}`} style={at(71, 672, 410)}>
          {experience.summary}
        </p>
      </div>
    </section>
  );
}

export function Contents() {
  return (
    <section id="work" className={page}>
      <h2 className={`fg-title ${ABS}`} style={at(71, 178)}>
        What you will
        <br />
        find inside?
      </h2>
      <ol
        className={`mt-8 lg:mt-0 ${ABS}`}
        style={at(902, 516, 407)}
      >
        {contents.map((item, i) => (
          <li key={item.label} style={{ marginBottom: `max(${u(33)}, 0.75rem)` }}>
            <a
              href={item.href}
              className="flex items-end justify-between gap-4 border-b-[3px] border-black pb-2 transition-opacity hover:opacity-60"
              style={{ minHeight: `max(${u(43)}, 2.75rem)` }}
            >
              <span className="fg-s25 fg-muted font-bold tracking-[-0.03em]">
                {i + 1}
              </span>
              <span className="fg-s35 font-medium tracking-[-0.03em] text-black">{item.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}
