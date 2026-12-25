import site from "../../data/site.json";

export function VisionSection() {
  return (
    <section
      id="vision"
      className="relative px-4 py-24 text-center"
      style={{
        background:
          "linear-gradient(to bottom, var(--color-bg) 0%, var(--color-surface) 22%, var(--color-surface) 78%, var(--color-bg) 100%)",
      }}
    >
      <div className="mx-auto max-w-3xl">
        <p
          className="text-xs font-semibold uppercase tracking-widest"
          style={{ color: "var(--color-primary)" }}
        >
          {site.shortName}
        </p>
        <h2
          className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
          style={{ color: "var(--color-text)" }}
        >
          {site.vision.heading}
        </h2>
        <p
          className="mt-6 text-lg leading-relaxed sm:text-xl"
          style={{ color: "var(--color-text-muted)" }}
        >
          {site.vision.text}
        </p>
      </div>
    </section>
  );
}
