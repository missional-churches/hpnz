import { useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
import site from "../../data/site.json";

// Modern responsive scroll-snap photo gallery carousel with smooth CSS fades
export function GallerySection() {
  const trackRef = useRef<HTMLDivElement>(null);

  function scrollByCard(direction: -1 | 1) {
    if (!trackRef.current) return;
    const width = trackRef.current.clientWidth * 0.75;
    trackRef.current.scrollBy({ left: direction * width, behavior: "smooth" });
  }

  return (
    <section
      id="gallery"
      className="animate-fade-up pt-10 pb-20"
      style={{
        background:
          "linear-gradient(to bottom, var(--color-bg) 0%, var(--color-surface) 20%, var(--color-surface) 80%, var(--color-bg) 100%)",
      }}
    >
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p
              className="text-xs font-semibold uppercase tracking-widest"
              style={{ color: "var(--color-primary)" }}
            >
              Life at {site.shortName}
            </p>
            <h2
              className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: "var(--color-text)" }}
            >
              Church Gallery
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous photos"
              className="flex h-10 w-10 items-center justify-center rounded-full border transition hover:opacity-80"
              style={{
                backgroundColor: "var(--color-bg)",
                borderColor: "var(--color-border)",
                color: "var(--color-text)",
              }}
            >
              <FontAwesomeIcon
                icon={faChevronLeft}
                className="h-4 w-4"
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Next photos"
              className="flex h-10 w-10 items-center justify-center rounded-full border transition hover:opacity-80"
              style={{
                backgroundColor: "var(--color-bg)",
                borderColor: "var(--color-border)",
                color: "var(--color-text)",
              }}
            >
              <FontAwesomeIcon
                icon={faChevronRight}
                className="h-4 w-4"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>

        {/* Smooth horizontal scroll-snap track */}
        <div
          ref={trackRef}
          className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
          style={{ scrollbarWidth: "none" }}
        >
          {site.gallery.map((item) => (
            <figure
              key={item.caption}
              className="group relative aspect-[4/3] w-[82vw] shrink-0 snap-start overflow-hidden rounded-2xl border shadow-sm sm:w-[46vw] lg:w-[31%]"
              style={{
                borderColor: "var(--color-border)",
                backgroundColor: "var(--color-primary-dark)",
              }}
            >
              {/* Render carousel photos in black and white with a theme-based hero fade */}
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover opacity-70 grayscale transition duration-500 group-hover:scale-105"
              />
              <figcaption
                className="absolute inset-x-0 bottom-0 px-4 pt-10 pb-3 text-sm font-semibold text-white"
                style={{
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0) 100%)",
                }}
              >
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
