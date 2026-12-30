import { profile } from "@/content/site";
import { ABS, at } from "@/lib/u";

const line = "border-0 border-t border-black/40";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex flex-col bg-white px-5 pt-6 pb-6 text-black sm:min-h-svh sm:pb-20 lg:block lg:h-[calc(var(--u)*1024)] lg:min-h-0 lg:p-0"
    >
      <header
        className={`fg-head flex justify-between ${ABS}`}
        style={at(71, 52, 1300)}
      >
        <span>{profile.title}</span>
        <span>{profile.year}</span>
      </header>
      <div className={`mt-3 ${line} lg:mt-0 ${ABS}`} style={at(67, 103, 1296)} />

      <h1
        className={`fg-hero mt-20 max-lg:text-center sm:mt-auto lg:mt-0 ${ABS} lg:whitespace-nowrap`}
        style={at(115, 316)}
      >
        {profile.title}
      </h1>

      <div
        className={`fg-head mt-2 flex justify-between max-lg:mx-auto max-lg:w-[82vw] lg:mt-0 ${ABS}`}
        style={at(131, 684, 1183)}
      >
        {profile.roles.map((role) => (
          <span key={role}>{role}</span>
        ))}
      </div>

      <div className={`mt-20 sm:mt-auto ${line} lg:mt-0 ${ABS}`} style={at(67, 964, 1296)} />
      <footer
        className={`fg-small mt-3 grid grid-cols-[auto_auto] justify-between gap-y-1 sm:flex lg:mt-0 ${ABS}`}
        style={at(75, 980, 1296)}
      >
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        <a href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a>
        <span className="max-sm:col-start-2 max-sm:row-start-1 max-sm:justify-self-end">
          {profile.location}
        </span>
      </footer>
    </section>
  );
}
