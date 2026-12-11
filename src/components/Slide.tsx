import { profile } from "@/content/portfolio";
import { ThemeToggle } from "./ThemeToggle";

/** One "page" of the presentation: running header, body, page number. */
export function Slide({
  id,
  page,
  tone = "default",
  showHeaderToggle = false,
  children,
}: {
  id: string;
  page?: number;
  tone?: "default" | "alt";
  showHeaderToggle?: boolean;
  children: React.ReactNode;
}) {
  const isHero = id === "top";
  return (
    <section
      id={id}
      className={`gutter relative flex min-h-svh scroll-mt-2 flex-col pt-6 pb-24 transition-colors duration-300 sm:pt-8 md:pt-11 md:pb-24 ${
        tone === "alt" ? "bg-bg-alt text-ink" : "bg-bg text-ink"
      } ${isHero ? "" : "border-t border-line"}`}
    >
      <div className="mx-auto flex w-full max-w-[1640px] flex-1 flex-col">
        <header className="flex items-center justify-between gap-4 text-xs font-medium tracking-tight text-muted sm:text-sm md:text-base">
          <span>{profile.kicker}</span>
          <div className="flex items-center gap-3 sm:gap-4">
            <span>{profile.date}</span>
            {showHeaderToggle ? <ThemeToggle /> : null}
          </div>
        </header>

        <div className="flex flex-1 flex-col py-8 sm:py-10 md:py-14">
          {children}
        </div>

        {page ? (
          <footer className="flex items-center justify-between pt-4 text-xs tabular-nums text-subtle sm:text-sm">
            <span className="hidden sm:inline">{profile.name}</span>
            <span className="ml-auto font-medium text-muted">
              {String(page).padStart(2, "0")}
              <span className="text-subtle"> / 13</span>
            </span>
          </footer>
        ) : null}
      </div>
    </section>
  );
}
