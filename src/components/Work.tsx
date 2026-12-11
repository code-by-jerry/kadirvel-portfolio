import type { WorkCategory } from "@/content/portfolio";
import { Gallery } from "./Gallery";
import { Reveal } from "./Reveal";
import { Slide } from "./Slide";

function Arrow() {
  return (
    <svg
      viewBox="0 0 110 86"
      className="w-14 shrink-0 md:w-28"
      fill="none"
      stroke="currentColor"
      strokeWidth="6"
      aria-hidden="true"
    >
      <path d="M0 43H103M66 1c7 23 19 36 40 42-21 6-33 19-40 42" />
    </svg>
  );
}

export function Work({ category, page }: { category: WorkCategory; page: number }) {
  return (
    <Slide id={category.id} page={page} dark>
      <div className="my-auto">
        <Reveal className="flex items-start justify-between gap-6">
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
        <p className="mt-10 mb-8 max-w-4xl text-lg text-white/70 md:text-2xl">
          {category.description}
        </p>
        <Reveal>
          <Gallery category={category} />
        </Reveal>
      </div>
    </Slide>
  );
}
