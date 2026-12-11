import { experience, impact, services, tools, work } from "@/content/portfolio";
import { Reveal } from "./Reveal";
import { Slide } from "./Slide";

export function Services() {
  return (
    <Slide id="services" page={3}>
      <Reveal>
        <h2 className="display title-xl">
          What I do?
          <br />
          (and love doing)
        </h2>
        <p className="mt-10 max-w-3xl text-lg leading-relaxed text-muted md:text-2xl">
          {services.intro}
        </p>
      </Reveal>
      <ul className="mt-auto grid grid-cols-2 gap-x-6 gap-y-8 pt-12 text-lg font-bold md:grid-cols-4 md:text-center md:text-2xl">
        {services.list.map((service, i) => (
          <li key={service}>
            <Reveal delay={(i % 4) * 80}>{service}</Reveal>
          </li>
        ))}
      </ul>
    </Slide>
  );
}

export function Tools() {
  const strong = (list: string[]) => (
    <strong className="font-bold text-ink">{list.join(", ")}</strong>
  );
  return (
    <Slide id="tools" page={4}>
      <Reveal>
        <h2 className="display title-xl">
          Tools
          <br />
          I’m fluent in.
        </h2>
        <p className="mt-12 max-w-4xl text-xl leading-relaxed text-muted md:text-3xl">
          {strong(tools.design)} and AI tools like {strong(tools.ai)}. I use them
          across design, editing and creative exploration, from a first concept to
          the final export.
        </p>
      </Reveal>
    </Slide>
  );
}

export function Experience() {
  return (
    <Slide id="experience" page={5}>
      <div className="grid gap-12 lg:grid-cols-2">
        <Reveal>
          <h2 className="display title-xl">
            Where
            <br />
            I’ve worked.
          </h2>
        </Reveal>
        <ol className="space-y-12 lg:pt-32">
          {experience.map((job) => (
            <li key={job.company}>
              <Reveal className="grid gap-3 sm:grid-cols-[12rem_1fr]">
                <span className="text-lg text-muted">{job.period}</span>
                <div>
                  <h3 className="text-2xl font-bold">{job.role}</h3>
                  <p className="text-xl text-muted">{job.company}</p>
                  <p className="mt-4 max-w-sm text-lg text-muted">{job.summary}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Slide>
  );
}

export function Impact() {
  return (
    <Slide id="impact" page={6}>
      <Reveal>
        <h2 className="display text-[clamp(2.5rem,7.5vw,8rem)]">
          Key impact at
          <br />
          {impact.company}
        </h2>
      </Reveal>
      <ul className="mt-auto list-disc self-end pt-12 pl-8 text-2xl font-bold tracking-tight md:text-4xl lg:text-5xl">
        {impact.list.map((item, i) => (
          <li key={item} className="py-1">
            <Reveal delay={i * 60}>{item}</Reveal>
          </li>
        ))}
      </ul>
    </Slide>
  );
}

export function Contents() {
  return (
    <Slide id="work" page={7}>
      <Reveal>
        <h2 className="display title-xl">
          What you will
          <br />
          find inside?
        </h2>
      </Reveal>
      <ol className="mt-auto w-full self-end pt-12 lg:w-1/2">
        {work.map((category, i) => (
          <li key={category.id}>
            <a
              href={`#${category.id}`}
              className="group flex items-end justify-between gap-4 border-b border-ink py-4 font-bold tracking-tight transition-[padding] hover:px-3"
            >
              <span className="text-2xl md:text-3xl">{i + 1}</span>
              <span className="text-right text-2xl md:text-4xl">{category.label}</span>
            </a>
          </li>
        ))}
      </ol>
    </Slide>
  );
}
