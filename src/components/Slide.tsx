import { profile } from "@/content/portfolio";

/** One "page" of the presentation: running header, body, page number. */
export function Slide({
  id,
  page,
  dark = false,
  children,
}: {
  id: string;
  page?: number;
  dark?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={`gutter flex min-h-svh flex-col pt-8 pb-20 md:pt-11 ${
        dark ? "bg-black text-white" : "bg-white text-ink"
      }`}
    >
      <header className="flex justify-between text-sm md:text-lg">
        <span>{profile.kicker}</span>
        <span>{profile.date}</span>
      </header>
      <div className="flex flex-1 flex-col py-10 md:py-14">{children}</div>
      {page ? (
        <footer className="text-right text-sm tabular-nums">
          {String(page).padStart(2, "0")}
        </footer>
      ) : null}
    </section>
  );
}
