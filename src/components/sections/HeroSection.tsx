import site from "../../data/site.json";

export function HeroSection() {
  const heroSrc = site.heroImage || "/assets/images/hero.jpg";

  return (
    <section
      className="relative flex min-h-[75vh] items-center justify-center overflow-hidden px-4 pt-24 pb-32 text-center"
      style={{
        backgroundColor: "var(--color-primary-dark)",
        color: "var(--color-on-primary)",
      }}
    >
      <img
        src={heroSrc}
        alt={`${site.siteName} worship gathering`}
        className="absolute inset-0 h-full w-full object-cover opacity-45"
        onError={(e) => {
          e.currentTarget.style.display = "none";
        }}
      />

      {/* Soft top-to-bottom blend into the next section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.2) 55%, var(--color-bg) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-3xl">
        {/* Use the dedicated hero SVG logo (separate from navigation and favicons) */}
        <img
          src="/assets/images/hpc-hero-logo.svg"
          alt={`${site.siteName} logo`}
          className="mx-auto mb-5 h-24 w-auto drop-shadow-md sm:h-28"
        />
        <p className="mb-3 text-xs font-semibold uppercase tracking-widest opacity-90">
          Hamilton, New Zealand
        </p>
        <h1 className="text-4xl font-bold tracking-tight drop-shadow-sm sm:text-6xl">
          Welcome to {site.siteName}
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base opacity-95 drop-shadow-sm sm:text-lg">
          {site.description}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href="#events"
            className="rounded-lg px-6 py-3 text-sm font-semibold shadow-sm transition hover:opacity-90"
            style={{
              backgroundColor: "var(--color-surface)",
              color: "var(--color-primary)",
            }}
          >
            Upcoming Events
          </a>
          <a
            href="#live-stream"
            className="rounded-lg border border-white/60 bg-black/15 px-6 py-3 text-sm font-semibold backdrop-blur-sm transition hover:bg-white/20"
          >
            Watch Live
          </a>
        </div>
      </div>
    </section>
  );
}
