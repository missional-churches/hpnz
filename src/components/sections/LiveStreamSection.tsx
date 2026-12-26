import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlay } from "@fortawesome/free-solid-svg-icons";
import site from "../../data/site.json";

export function LiveStreamSection() {
  const [loaded, setLoaded] = useState(false);

  return (
    <section
      id="live-stream"
      className="px-4 py-20"
      style={{ backgroundColor: "var(--color-bg)", color: "var(--color-text)" }}
    >
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-3xl font-bold tracking-tight">
          {site.liveStream.heading}
        </h2>
        <p
          className="mt-2 text-sm sm:text-base"
          style={{ color: "var(--color-text-muted)" }}
        >
          {site.liveStream.subtitle}
        </p>

        <div
          className="relative mt-8 aspect-video w-full overflow-hidden rounded-2xl border shadow-sm"
          style={{
            borderColor: "var(--color-border)",
            backgroundColor: "var(--color-primary-dark)",
          }}
        >
          {loaded ? (
            <iframe
              className="h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${site.liveStream.youtubeId}?autoplay=1`}
              title="HPC NZ Live Stream"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={() => setLoaded(true)}
              className="flex h-full w-full flex-col items-center justify-center gap-3 text-white transition hover:bg-black/20"
              aria-label="Load YouTube Live Stream"
            >
              <span
                className="flex h-16 w-16 items-center justify-center rounded-full shadow-lg"
                style={{ backgroundColor: "var(--color-primary)" }}
              >
                <FontAwesomeIcon
                  icon={faPlay}
                  className="ml-1 text-2xl"
                  aria-hidden="true"
                />
              </span>
              <span className="text-sm font-medium">
                Click to load YouTube stream (privacy-friendly)
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
