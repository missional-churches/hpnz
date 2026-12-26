import { useMemo, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBookOpen,
  faMagnifyingGlass,
  faPlay,
  faTag,
} from "@fortawesome/free-solid-svg-icons";
import { Navbar } from "../components/sections/Navbar";
import { Footer } from "../components/sections/Footer";
import site from "../data/site.json";

export function SermonsPage() {
  const [selectedTopic, setSelectedTopic] = useState("All");
  const [selectedPortion, setSelectedPortion] = useState("All");
  const [sortOrder, setSortOrder] = useState<"newest" | "oldest" | "title">(
    "newest",
  );
  const [query, setQuery] = useState("");
  const [activeVideoId, setActiveVideoId] = useState<string | null>(null);

  const topics = useMemo(
    () => ["All", ...Array.from(new Set(site.sermons.map((s) => s.topic)))],
    [],
  );
  const portions = useMemo(
    () => [
      "All",
      ...Array.from(new Set(site.sermons.map((s) => s.biblePortion))),
    ],
    [],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...site.sermons]
      .filter((s) =>
        selectedTopic === "All" ? true : s.topic === selectedTopic,
      )
      .filter((s) =>
        selectedPortion === "All" ? true : s.biblePortion === selectedPortion,
      )
      .filter((s) =>
        !q
          ? true
          : s.title.toLowerCase().includes(q) ||
            s.topic.toLowerCase().includes(q) ||
            s.biblePortion.toLowerCase().includes(q),
      )
      .sort((a, b) => {
        if (sortOrder === "title") return a.title.localeCompare(b.title);
        return sortOrder === "newest"
          ? b.date.localeCompare(a.date)
          : a.date.localeCompare(b.date);
      });
  }, [selectedTopic, selectedPortion, sortOrder, query]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <section
          className="px-4 py-16 text-center"
          style={{
            backgroundColor: "var(--color-primary-dark)",
            color: "var(--color-on-primary)",
          }}
        >
          <div className="mx-auto max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-widest opacity-85">
              {site.shortName}
            </p>
            <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
              Sermons
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-base opacity-90">
              Watch recent messages and filter by topic or Bible portion.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-12">
          {/* Filters & Sort */}
          <div
            className="grid gap-4 rounded-2xl border p-5 sm:grid-cols-2 lg:grid-cols-4"
            style={{
              backgroundColor: "var(--color-surface)",
              borderColor: "var(--color-border)",
            }}
          >
            <label
              className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider"
              style={{ color: "var(--color-text-muted)" }}
            >
              Search
              <span className="relative flex items-center">
                <FontAwesomeIcon
                  icon={faMagnifyingGlass}
                  className="pointer-events-none absolute left-3 h-4 w-4"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Title, topic, passage..."
                  className="w-full rounded-lg border py-2 pr-3 pl-9 text-sm font-normal"
                  style={{
                    borderColor: "var(--color-border)",
                    backgroundColor: "var(--color-bg)",
                    color: "var(--color-text)",
                  }}
                />
              </span>
            </label>

            <label
              className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider"
              style={{ color: "var(--color-text-muted)" }}
            >
              Topic
              <select
                value={selectedTopic}
                onChange={(e) => setSelectedTopic(e.target.value)}
                className="rounded-lg border px-3 py-2 text-sm font-normal"
                style={{
                  borderColor: "var(--color-border)",
                  backgroundColor: "var(--color-bg)",
                  color: "var(--color-text)",
                }}
              >
                {topics.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </label>

            <label
              className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider"
              style={{ color: "var(--color-text-muted)" }}
            >
              Bible Portion
              <select
                value={selectedPortion}
                onChange={(e) => setSelectedPortion(e.target.value)}
                className="rounded-lg border px-3 py-2 text-sm font-normal"
                style={{
                  borderColor: "var(--color-border)",
                  backgroundColor: "var(--color-bg)",
                  color: "var(--color-text)",
                }}
              >
                {portions.map((p) => (
                  <option key={p} value={p}>
                    {p}
                  </option>
                ))}
              </select>
            </label>

            <label
              className="flex flex-col gap-1.5 text-xs font-semibold uppercase tracking-wider"
              style={{ color: "var(--color-text-muted)" }}
            >
              Sort By
              <select
                value={sortOrder}
                onChange={(e) =>
                  setSortOrder(e.target.value as "newest" | "oldest" | "title")
                }
                className="rounded-lg border px-3 py-2 text-sm font-normal"
                style={{
                  borderColor: "var(--color-border)",
                  backgroundColor: "var(--color-bg)",
                  color: "var(--color-text)",
                }}
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="title">Title (A–Z)</option>
              </select>
            </label>
          </div>

          {/* Sermon Cards */}
          {filtered.length === 0 ? (
            <p
              className="mt-12 text-center text-sm"
              style={{ color: "var(--color-text-muted)" }}
            >
              No sermons match your current filters.
            </p>
          ) : (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((sermon) => {
                const isPlaying = activeVideoId === sermon.id;
                return (
                  <article
                    key={sermon.id}
                    className="flex flex-col overflow-hidden rounded-2xl border"
                    style={{
                      backgroundColor: "var(--color-surface)",
                      borderColor: "var(--color-border)",
                    }}
                  >
                    <div
                      className="relative aspect-video w-full"
                      style={{ backgroundColor: "var(--color-primary-dark)" }}
                    >
                      {isPlaying ? (
                        <iframe
                          className="h-full w-full"
                          src={`https://www.youtube-nocookie.com/embed/${sermon.youtubeId}?autoplay=1`}
                          title={sermon.title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        />
                      ) : (
                        <button
                          type="button"
                          onClick={() => setActiveVideoId(sermon.id)}
                          aria-label={`Play sermon: ${sermon.title}`}
                          className="flex h-full w-full flex-col items-center justify-center gap-2 text-white transition hover:bg-black/20"
                        >
                          <span
                            className="flex h-12 w-12 items-center justify-center rounded-full shadow"
                            style={{ backgroundColor: "var(--color-primary)" }}
                          >
                            <FontAwesomeIcon
                              icon={faPlay}
                              className="ml-0.5 h-5 w-5"
                              aria-hidden="true"
                            />
                          </span>
                          <span className="text-xs opacity-90">
                            Click to play
                          </span>
                        </button>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <p
                        className="text-xs font-medium"
                        style={{ color: "var(--color-text-muted)" }}
                      >
                        {sermon.date} · {sermon.speaker}
                      </p>
                      <h2
                        className="mt-1 text-lg font-bold"
                        style={{ color: "var(--color-text)" }}
                      >
                        {sermon.title}
                      </h2>
                      <p
                        className="mt-2 flex-1 text-sm"
                        style={{ color: "var(--color-text-muted)" }}
                      >
                        {sermon.summary}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium">
                        <span
                          className="inline-flex items-center gap-1 rounded-full px-2.5 py-1"
                          style={{
                            backgroundColor: "var(--color-bg)",
                            color: "var(--color-primary)",
                          }}
                        >
                          <FontAwesomeIcon
                            icon={faTag}
                            className="h-3 w-3"
                            aria-hidden="true"
                          />{" "}
                          {sermon.topic}
                        </span>
                        <span
                          className="inline-flex items-center gap-1 rounded-full px-2.5 py-1"
                          style={{
                            backgroundColor: "var(--color-bg)",
                            color: "var(--color-text-muted)",
                          }}
                        >
                          <FontAwesomeIcon
                            icon={faBookOpen}
                            className="h-3 w-3"
                            aria-hidden="true"
                          />{" "}
                          {sermon.biblePortion}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
