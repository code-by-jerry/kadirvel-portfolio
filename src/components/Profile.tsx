import {
  experience,
  impact,
  services,
  tools,
  type WorkCategory,
} from "@/content/portfolio";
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
        <p className="mt-8 max-w-3xl text-base leading-relaxed text-muted sm:mt-10 sm:text-xl md:text-2xl">
          {services.intro}
        </p>
      </Reveal>

      <ul className="mt-auto grid grid-cols-1 gap-x-8 gap-y-2 pt-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-y-8">
        {services.list.map((service, i) => (
          <li key={service}>
            <Reveal
              delay={(i % 4) * 70}
              className="flex items-baseline justify-between border-t border-line py-4 lg:flex-col lg:gap-3 lg:py-5"
            >
              <span className="text-xs font-medium tabular-nums text-subtle">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-lg font-bold tracking-tight sm:text-xl md:text-2xl">
                {service}
              </span>
            </Reveal>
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
        <p className="mt-8 max-w-4xl text-lg leading-relaxed text-muted sm:mt-12 sm:text-2xl md:text-3xl">
          {strong(tools.design)} and AI tools like {strong(tools.ai)}.{" "}
          {tools.summary}
        </p>
      </Reveal>

      <Reveal className="mt-auto grid gap-6 pt-12 sm:grid-cols-2">
        <div className="rounded-2xl border border-line bg-bg-alt p-5 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-subtle">
            Design & Video Suite
          </p>
          <ul className="mt-3.5 flex flex-wrap gap-2">
            {tools.design.map((item) => (
              <li
                key={item}
                className="rounded-full border border-line-strong bg-bg px-3.5 py-1.5 text-sm font-semibold text-ink sm:text-base"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-line bg-bg-alt p-5 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-subtle">
            AI Creative Workflow
          </p>
          <ul className="mt-3.5 flex flex-wrap gap-2">
            {tools.ai.map((item) => (
              <li
                key={item}
                className="rounded-full border border-line-strong bg-bg px-3.5 py-1.5 text-sm font-semibold text-ink sm:text-base"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Slide>
  );
}

export function Experience() {
  return (
    <Slide id="experience" page={5}>
      <div className="my-auto grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-16">
        <Reveal>
          <h2 className="display title-xl">
            Where
            <br />
            I’ve worked.
          </h2>
        </Reveal>

        <ol className="space-y-8">
          {experience.map((job) => (
            <li key={job.company}>
              <Reveal className="rounded-2xl border border-line bg-bg-alt p-6 sm:p-8">
                <div className="grid gap-3 sm:grid-cols-[9.5rem_1fr] sm:gap-6">
                  <span className="text-sm font-semibold tabular-nums text-muted sm:pt-1 sm:text-base">
                    {job.period}
                  </span>
                  <div>
                    <h3 className="text-xl font-bold tracking-tight sm:text-2xl md:text-3xl">
                      {job.role}
                    </h3>
                    <p className="mt-1 text-base font-medium text-muted sm:text-xl">
                      {job.company}
                    </p>
                    <p className="mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-lg">
                      {job.summary}
                    </p>
                  </div>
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
        <h2 className="display text-[clamp(2.25rem,7.2vw,7.75rem)]">
          Key impact at
          <br />
          {impact.company}
        </h2>
      </Reveal>

      <ul className="mt-auto w-full self-end pt-10 sm:w-auto sm:min-w-[22rem] lg:min-w-[34rem]">
        {impact.list.map((item, i) => (
          <li key={item} className="border-b border-line py-2.5 sm:py-3.5">
            <Reveal
              delay={i * 55}
              className="flex items-center gap-4 text-xl font-bold tracking-tight sm:text-3xl lg:text-4xl"
            >
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 shrink-0 rounded-full bg-ink"
              />
              <span>{item}</span>
            </Reveal>
          </li>
        ))}
      </ul>
    </Slide>
  );
}

export function Contents({ categories }: { categories: WorkCategory[] }) {
  return (
    <Slide id="work" page={7}>
      <Reveal>
        <h2 className="display title-xl">
          What you will
          <br />
          find inside?
        </h2>
      </Reveal>

      <ol className="mt-auto w-full self-end pt-10 lg:w-7/12">
        {categories.map((category, i) => (
          <li key={category.id}>
            <a
              href={`#${category.id}`}
              className="group flex items-baseline justify-between gap-4 border-b border-ink/80 py-3.5 font-bold tracking-tight transition-all hover:px-3 sm:py-4"
            >
              <span className="text-xl tabular-nums text-muted transition-colors group-hover:text-ink sm:text-2xl md:text-3xl">
                {i + 1}
              </span>
              <span className="flex items-baseline gap-3 text-right text-xl sm:text-3xl md:text-4xl">
                <span>{category.label}</span>
                <span className="rounded-full bg-surface px-2.5 py-0.5 text-xs font-semibold tabular-nums text-muted">
                  {category.items.length}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ol>
    </Slide>
  );
}
