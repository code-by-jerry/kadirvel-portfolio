import type { WorkCategory } from "@/content/portfolio";
import { Gallery } from "./Gallery";
import { Reveal } from "./Reveal";
import { Slide } from "./Slide";

function Arrow() {
  return (
    <svg
      viewBox="0 0 110 86"
      className="mt-1 w-11 shrink-0 sm:w-16 md:w-24 lg:w-28"
      fill="none"
      stroke="currentColor"
      strokeWidth="6"
      aria-hidden="true"
    >
      <path d="M0 43H103M66 1c7 23 19 36 40 42-21 6-33 19-40 42" />
    </svg>
  );
}

export function Work({
  category,
  page,
}: {
  category: WorkCategory;
  page: number;
}) {
  return (
    <Slide id={category.id} page={page} tone="alt">
      <div className="my-auto">
        <Reveal className="flex items-start justify-between gap-4 sm:gap-6">
          <h2 className="display title-2xl">
            {category.title[0]}
            {category.title[1] && (
              <>
                <br />
                {category.title[1]}
              </>
            )}
          </h2>
          <Arrow />
        </Reveal>

        <div className="mt-6 mb-7 flex flex-col gap-4 sm:mt-8 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-3xl text-base leading-relaxed text-muted sm:text-xl md:text-2xl">
            {category.description}
          </p>

          {category.driveFolderUrl ? (
            <a
              href={category.driveFolderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border border-line-strong bg-bg px-4 py-2 text-xs font-semibold text-ink transition-colors hover:bg-accent-bg hover:text-accent-ink sm:self-auto sm:text-sm"
            >
              <span>Open Drive Folder</span>
              <span aria-hidden="true">↗</span>
            </a>
          ) : null}
        </div>

        <Reveal>
          <Gallery category={category} />
        </Reveal>
      </div>
    </Slide>
  );
}
